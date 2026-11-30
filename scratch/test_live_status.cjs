const http = require('http');

function check(url) {
  return new Promise((resolve) => {
    http.get(url, (res) => {
      console.log(`[${res.statusCode}] ${url}`);
      resolve(res.statusCode);
    }).on('error', (e) => {
      console.error(`[ERR] ${url}: ${e.message}`);
      resolve(null);
    });
  });
}

(async () => {
  await check('http://localhost:5173');
  await check('http://localhost:5000/api/health');
})();
