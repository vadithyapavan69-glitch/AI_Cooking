const https = require('https');
const fs = require('fs');

const content = fs.readFileSync('./frontend/src/data/indianCatalogue.ts', 'utf8');

const videoMatches = [...content.matchAll(/"id":\s*"([^"]+)",[\s\S]*?"name":\s*"([^"]+)",[\s\S]*?"videoUrl":\s*"([^"]+)"/g)];

console.log(`Checking ${videoMatches.length} videos...`);

function checkOembed(url) {
  return new Promise((resolve) => {
    // Extract videoId from embed or watch URL
    const match = url.match(/(?:embed\/|v=|youtu\.be\/)([^?&/]+)/);
    if (!match) {
      resolve({ url, status: 'Invalid format', error: 'No ID found' });
      return;
    }
    const videoId = match[1];
    const oembedUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;

    https.get(oembedUrl, {
      headers: {
        'User-Agent': 'AIMantra/1.0 (Testing Video Embeddability)'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve({
            videoId,
            status: res.statusCode,
            title: json.title,
            author: json.author_name,
            provider: json.provider_name
          });
        } catch (e) {
          resolve({
            videoId,
            status: res.statusCode,
            error: data.trim()
          });
        }
      });
    }).on('error', err => {
      resolve({ videoId, status: 'Network Error', error: err.message });
    });
  });
}

(async () => {
  const results = [];
  for (const m of videoMatches) {
    const id = m[1];
    const name = m[2];
    const videoUrl = m[3];
    const res = await checkOembed(videoUrl);
    results.push({ id, name, videoUrl, ...res });
    console.log(`[${res.status}] ${name}: ${res.title || res.error || ''} (${res.author || ''})`);
    await new Promise(r => setTimeout(r, 200));
  }

  const valid = results.filter(r => r.status === 200);
  const invalid = results.filter(r => r.status !== 200);
  console.log(`\n========================================`);
  console.log(`Valid embeddable videos: ${valid.length} / ${results.length}`);
  if (invalid.length > 0) {
    console.log(`Invalid / restricted videos: ${invalid.length}`);
    invalid.forEach(inv => console.log(` - ${inv.name} (${inv.videoId}): status ${inv.status} - ${inv.error}`));
  }
  console.log(`========================================\n`);
})();
