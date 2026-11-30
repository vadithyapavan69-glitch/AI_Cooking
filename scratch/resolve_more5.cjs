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
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFfJ4NhyU8DZDe4CgG5aL7Pja6UUuw9h4Qn3ctcjAHpLzSxLJWsdogYmK2IvXTkUsi31QnLp6yfx0knR3t_EnYbRR942m2AvmNPMuO9weCXvo2d3j7tkJsf2NSxatzQOI5q',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEQ8pBws11mDocGn11RVwVLrV6x8iqCXL13MyCFpJFxOmDpf3S2bdl6s2Pa-xzna89ajpvtVG6odud2hehTuL0FvGADCQKsWJI5tlcpB3WcEaUuyGW_wpMcnSCARvDNJSM='
  ];
  for (const u of testUrls) {
    const r = await resolveRedirect(u);
    console.log(r);
  }
})();
