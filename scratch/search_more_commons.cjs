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

async function searchVideos(query) {
  const searchUrl = 'https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=' +
    encodeURIComponent(query + ' filetype:video') + '&srnamespace=6&srlimit=10&format=json';
  const sRes = await get(searchUrl);
  const titles = (sRes.query.search || []).map(s => s.title);
  if (titles.length === 0) return [];

  const infoUrl = 'https://commons.wikimedia.org/w/api.php?action=query&titles=' +
    encodeURIComponent(titles.join('|')) + '&prop=imageinfo&iiprop=url|size|mime|extmetadata|derivatives&format=json';
  const iRes = await get(infoUrl);
  const results = [];
  for (const pid in iRes.query.pages) {
    const p = iRes.query.pages[pid];
    if (p.imageinfo && p.imageinfo[0]) {
      const info = p.imageinfo[0];
      const meta = info.extmetadata || {};
      const desc = meta.ImageDescription ? meta.ImageDescription.value : '';
      results.push({
        title: p.title,
        url: info.url,
        mime: info.mime,
        desc: desc.replace(/<[^>]+>/g, '').slice(0, 150),
        derivatives: info.derivatives
      });
    }
  }
  return results;
}

(async () => {
  const queries = [
    'samosa',
    'pakora',
    'vada',
    'puri frying',
    'poori',
    'paratha',
    'dal tadka',
    'paneer',
    'biryani',
    'thali',
    'chole',
    'idli'
  ];

  for (const q of queries) {
    const res = await searchVideos(q);
    console.log(`\n=== Query: "${q}" (${res.length} results) ===`);
    res.forEach(r => {
      console.log(`- ${r.title}`);
      console.log(`  Desc: ${r.desc}`);
      console.log(`  URL: ${r.url}`);
    });
  }
})();
