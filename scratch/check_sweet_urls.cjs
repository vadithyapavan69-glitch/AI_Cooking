const https = require('https');

const urls = [
  'https://commons.wikimedia.org/wiki/Special:FilePath/Gulab_jamun_(subcontinental_dessert).jpg?width=600',
  'https://commons.wikimedia.org/wiki/Special:FilePath/Gulab%20jamun%20(subcontinental%20dessert).jpg?width=600',
  'https://commons.wikimedia.org/wiki/Special:FilePath/Jalebi%202.JPG?width=600',
  'https://commons.wikimedia.org/wiki/Special:FilePath/Rasgulla%20served%20in%20a%20bowl.jpg?width=600',
  'https://commons.wikimedia.org/wiki/Special:FilePath/Rasgulla.jpg?width=600',
  'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80'
];

async function check(url) {
  return new Promise((resolve) => {
    https.request(url, { method: 'HEAD', headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      resolve({ url, status: res.statusCode });
    }).on('error', (e) => resolve({ url, error: e.message })).end();
  });
}

(async () => {
  for (const u of urls) {
    const res = await check(u);
    console.log(`${res.status}: ${res.url}`);
  }
})();
