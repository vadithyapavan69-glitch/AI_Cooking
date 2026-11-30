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
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHwYgdcbLfqlTeLUv3XUGL5qMS2Ic5VhOhl4w0ph35lqSfG0zqZaGgxrSv2nhtJq2QcDG7OXffkeSYn1u2XFEiiqwtkwHjUx4vjBaEtz2H6jtLf1svRX0Mznz_CtwAmgd5l',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGUegMA52F3-ERdj8MInRSxDSR-WMUkbPtB50hb7IBBow2lL-Vkm9avT1e-YDUQWOFv3G6K3IpP5_oiIlAJxJZqf_xYwggs_z-_UJW13KLPsm1OSZGBySHe9-OyKj0QNbvf',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQE4fJjtpo_OKtWacd8ecbVQjYYlGOE6-o-D48W5wCxtl3mwgyWdH0VyEqibp8Xcni5eAm6PZZ1pUdQfrRmrZIlfURNwSBdEoMtNAavVcyhCCqgxXyLWzG_AAIj-ERM3mqIB',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQG2GI_H9rdknblVp-taNauDTkdKF4FD9CcBK0qS6jD7-BrjEWz4OlbGr_a0e0nSFXLnUYbR4cuI8126hUgtMH1kJQ5x_wwEVf4pFwUA-mbM7bcH2zpaljrK_tqggljbco0L'
  ];
  for (const u of testUrls) {
    const r = await resolveRedirect(u);
    console.log(r);
  }
})();
