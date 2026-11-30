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
  const title = 'File:Preparation of vada in a street shop near Chikkalsandra, Bannashankari, Bangalore.webm';
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&titles=' +
    encodeURIComponent(title) + '&prop=imageinfo&iiprop=url|size|mime|extmetadata|derivatives&format=json';
  const res = await get(url);
  const p = Object.values(res.query.pages)[0];
  console.log('Vada video info:', JSON.stringify(p.imageinfo[0], null, 2));
})();
