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
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHr6JckJITvgbUS7-qcGTOFGWXHiNHskEBhNuEpKWSI4SSBSwkzRjZCTyd2qJrMdBqf3opeRpojw_bTik0XEXTH3hYGD6j7C5gvIvDiu9NPmP9jshi0HeJnR30TCl5ZIQe5'
  ];
  for (const u of testUrls) {
    const r = await resolveRedirect(u);
    console.log(r);
  }
})();
