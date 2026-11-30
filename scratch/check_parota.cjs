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

(async () => {
  const titles = [
    'File:A Aesthetic Parota making part 1.ogv',
    'File:Outdoor Biryani Cooking - Chendua - North 24 Parganas 20180107162843.webm',
    'File:Rice Cooking on a gas stove.webm',
    'File:2 layered Gujarati Roti 05.webm'
  ];
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&titles=' +
    encodeURIComponent(titles.join('|')) + '&prop=imageinfo&iiprop=url|size|mime|extmetadata|derivatives&format=json';
  const res = await get(url);
  for (const pid in res.query.pages) {
    const p = res.query.pages[pid];
    console.log(`\nTitle: ${p.title}`);
    if (p.imageinfo && p.imageinfo[0]) {
      const info = p.imageinfo[0];
      const desc = info.extmetadata?.ImageDescription?.value || '';
      console.log(`- Desc: ${desc.replace(/<[^>]+>/g, '').slice(0, 150)}`);
      console.log(`- URL: ${info.url}`);
    }
  }
})();
