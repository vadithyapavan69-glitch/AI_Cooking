const https = require('https');

function checkHead(url) {
  return new Promise((resolve) => {
    https.request(url, { method: 'HEAD', headers: { 'User-Agent': 'AIMantraApp/1.0 (contact@aimantra.org)' } }, (res) => {
      resolve({ url, status: res.statusCode, length: res.headers['content-length'] });
    }).on('error', (e) => resolve({ url, error: e.message })).end();
  });
}

(async () => {
  const base = 'https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Preparation_of_vada_in_a_street_shop_near_Chikkalsandra%2C_Bannashankari%2C_Bangalore.webm/Preparation_of_vada_in_a_street_shop_near_Chikkalsandra%2C_Bannashankari%2C_Bangalore.webm';
  const urls = [
    `${base}.240p.vp9.webm`,
    `${base}.360p.vp9.webm`,
    `${base}.480p.vp9.webm`
  ];
  for (const u of urls) {
    const res = await checkHead(u);
    console.log(res);
  }
})();
