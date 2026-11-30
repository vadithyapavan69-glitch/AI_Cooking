const https = require('https');

function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'AIMantraApp/1.0 (test@example.com)' } }, (res) => {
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
    encodeURIComponent(query + ' filetype:video') + '&srnamespace=6&srlimit=8&format=json';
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
      results.push({
        title: p.title,
        url: info.url,
        mime: info.mime,
        derivatives: info.derivatives,
        author: meta.Artist ? meta.Artist.value : '',
        license: meta.LicenseShortName ? meta.LicenseShortName.value : 'CC BY-SA'
      });
    }
  }
  return results;
}

(async () => {
  const topics = [
    'dosa cooking',
    'roti cooking',
    'chapati cooking',
    'biryani cooking',
    'curry cooking',
    'vegetables cooking pan',
    'rice cooking',
    'street food cooking',
    'jalebi cooking',
    'sweets cooking',
    'fish cooking pan'
  ];
  for (const topic of topics) {
    console.log(`\n=== Query: ${topic} ===`);
    try {
      const vids = await searchVideos(topic);
      vids.forEach(v => {
        console.log(`- ${v.title} (${v.mime})`);
        console.log(`  URL: ${v.url}`);
      });
    } catch (e) {
      console.log('Error:', e.message);
    }
  }
})();
