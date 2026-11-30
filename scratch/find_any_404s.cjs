const https = require('https');
const http = require('http');
const { INDIAN_CATALOGUE_RECIPES } = require('../backend/dist/catalogueData.js');

function checkUrl(url) {
  return new Promise((resolve) => {
    try {
      const client = url.startsWith('https') ? https : http;
      const req = client.get(
        url,
        {
          headers: {
            'User-Agent': 'AIMantraImageValidator/1.0 (contact@aimantra.org)'
          },
          timeout: 12000
        },
        (res) => {
          if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
            checkUrl(res.headers.location).then(resolve);
            return;
          }
          resolve({
            statusCode: res.statusCode,
            contentType: res.headers['content-type'] || 'unknown'
          });
          res.resume();
        }
      );
      req.on('error', (err) => {
        resolve({ statusCode: 0, error: err.message });
      });
      req.on('timeout', () => {
        req.destroy();
        resolve({ statusCode: 408, error: 'Timeout' });
      });
    } catch (e) {
      resolve({ statusCode: 0, error: e.message });
    }
  });
}

async function run() {
  console.log(`Checking all ${INDIAN_CATALOGUE_RECIPES.length} recipes for dead links (HTTP 404/broken)...`);
  const broken = [];
  const rateLimited = [];
  const ok = [];

  for (let i = 0; i < INDIAN_CATALOGUE_RECIPES.length; i++) {
    const rec = INDIAN_CATALOGUE_RECIPES[i];
    await new Promise((r) => setTimeout(r, 250)); // gentle pacing to respect Wikimedia rate limits

    const res = await checkUrl(rec.imageUrl);
    if (res.statusCode === 200) {
      ok.push(rec);
    } else if (res.statusCode === 404) {
      broken.push({ id: rec.id, name: rec.name, url: rec.imageUrl, source: rec.imageSource });
      console.log(`❌ 404 Not Found: [${rec.id}] ${rec.name} -> ${rec.imageUrl}`);
    } else if (res.statusCode === 429) {
      rateLimited.push({ id: rec.id, name: rec.name, url: rec.imageUrl });
    } else {
      console.log(`⚠️ Status ${res.statusCode}: [${rec.id}] ${rec.name}`);
      broken.push({ id: rec.id, name: rec.name, url: rec.imageUrl, status: res.statusCode });
    }

    if ((i + 1) % 20 === 0) {
      console.log(`Progress: ${i + 1}/${INDIAN_CATALOGUE_RECIPES.length}...`);
    }
  }

  console.log('----------------------------------------------------');
  console.log(`Results: ${ok.length} OK, ${rateLimited.length} Rate Limited (HTTP 429, valid Wikimedia URLs), ${broken.length} Broken/404`);
  const fs = require('fs');
  fs.writeFileSync('scratch/broken_images.json', JSON.stringify(broken, null, 2));
}

run();
