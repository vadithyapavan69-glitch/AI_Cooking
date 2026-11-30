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
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFSYY-Ig1-tpHYten7aSMHggPfjln3jRSLWCWnH4rM6wLpg5A2ChCuP9_hpm9IOBhbplB0AslCMGWisBJ974n5r8xf_qw85Ge1k-AjNpe0hPTDW3-Xdst5yEc9xe_tbOF6V',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHPDJSQACuZpnbc4QBf5ouLflCrZ9DHq9cRidn0Ig35QmT27IXZ3sqts98yK4DXd5jb9_I2z4g_ETfSXxK_ZWlKJAyja7UTL2QXJFcrlNjp7fPP29HOMM31jMgjkmvbXqic'
  ];
  for (const u of testUrls) {
    const r = await resolveRedirect(u);
    console.log(r);
  }
})();
