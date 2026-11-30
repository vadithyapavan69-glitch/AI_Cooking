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
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category:Videos_of_cooking_from_India&cmlimit=100&format=json';
  const res = await get(url);
  console.log('Category members in Videos of cooking from India:');
  const members = (res.query.categorymembers || []);
  console.log(`Found ${members.length} members`);
  members.forEach(m => {
    console.log(`- ${m.title}`);
  });
})();
