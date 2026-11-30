const https = require('https');

function resolveRedirect(redirectUrl) {
  return new Promise((resolve) => {
    https.get(redirectUrl, (res) => {
      resolve({ location: res.headers.location, statusCode: res.statusCode });
    }).on('error', err => resolve({ error: err.message }));
  });
}

(async () => {
  const testUrls = [
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEjhJs1mT-R2qN8Kg--1SacYbSB871Wo0-sPzhzbghRU39v5_7NDjoon_uZQ1eishlxUN7QbP3NtXCvJd1fCgSKsoSfLtNGNfyA_kZjsi-5eSiMCGIAIwBtlBlzQ_BiqlB8',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEoRCRpf8Eatj2DsWbAxO0CnT5Sp7vpoPVVuFJiLrglk5Y76molWOfsFWQBbGaN-j2qxw0oWdnTnQ2QmsU5zjssIfoG1O65BORSsMLLm9sIlNm_heqkC9KAViZ5QPV7tuQgiud-pIYTHQ4WFDZ7iouBtsaPk5AGf3ehpkQA'
  ];
  for (const u of testUrls) {
    const r = await resolveRedirect(u);
    console.log(r);
  }
})();
