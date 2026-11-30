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
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEdCbWf2__dCdMoTiLw88VIrgO_uKdf3HSQf_CIBYdEUf7pmphDBmuPmVkOmgJFMHlzs3gsdZNhw3Wc1Bp0akF5uezrdOa5bD8_F7J8eE5V48v_7rKIYM2H9URbr1fXE8Q=',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFP-DFnmQylapxNGgYN_YPzeEYFnhPHRJHoAljro3MPPEcx1UOTobvBM3NV-HWwPI4LE-6b8HbRITA2X0fLjUUHcOPtrXHreCUDlmx9XH3JNOMBna-W2OEAw8_dUBG9anvlTWccwc0='
  ];
  for (const u of testUrls) {
    const r = await resolveRedirect(u);
    console.log(r);
  }
})();
