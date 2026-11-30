const https = require('https');

function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'AIMantraApp/1.0 (contact@aimantra.org)' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch(e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function getCategoryMembers(category) {
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=' +
    encodeURIComponent('Category:' + category) + '&cmtype=file&cmlimit=50&format=json';
  const res = await get(url);
  const files = (res.query.categorymembers || []).map(m => m.title);
  return files;
}

(async () => {
  const categories = [
    'Videos of food preparation in India',
    'Videos of Indian cuisine',
    'Cuisine of India videos',
    'Cooking in India videos'
  ];

  for (const cat of categories) {
    console.log(`\n=== Category: ${cat} ===`);
    try {
      const files = await getCategoryMembers(cat);
      console.log(`Found ${files.length} files:`);
      files.forEach(f => console.log(` - ${f}`));
    } catch(e) {
      console.log('Error:', e.message);
    }
  }

  // Also search for subcategories of "Videos of food preparation" or "Indian cuisine"
  const subcatUrl = 'https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Videos_of_food_preparation&cmtype=subcat&format=json';
  const subcats = await get(subcatUrl);
  console.log('\n=== Subcategories of Videos of food preparation ===');
  (subcats.query.categorymembers || []).forEach(s => console.log(' - ' + s.title));
})();
