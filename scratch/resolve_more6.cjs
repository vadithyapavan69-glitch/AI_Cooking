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
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQH3s5MxhUAKB9i2A6nl1h3B0Rk33P8CuyrmUBw6bbm_DfoTdrNxFcH9xd38R1AVzSi4s4RuO4mTO2L1HLxYoUjH08sBP23G4V3C0ALOEWYRArTHvYMAHTL9TAQaANzFAgPF',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHRo5qV2-4dOeLNYtuWrclYpJtIvxtJr7XUNiY5kX0AJeE-0IYbDppLjOEXxT2UIGmUZVJhDsdJ4TUsndEey-MF2dMJRhmQ_nbm5_BoJQzxgHgf-nNnXVpx-hpB9hFVqK9y',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQES7hXNE2BgSGcfJOHmq4PfiSSddmWOpMcuku-D8O1CNlV42VwyhjMUO5N89R1I0jzeQoAxSzzz0bqF3Iw4k_UaF6UNsDUwhOIK0EpZeEfi59ifrmWGRFkyivPwRA4jguZF',
    'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQG8WT48oTiJ8uDJOlGeYXWBGY8oxw_54_boo3u8x5PAE2ydCncywflY6P0V9UPm0UDskrOxLp5nlRbxhJHpa1O1kQsAmKf0hZE0WHBLEdoCTAIopsr9gC81zZn2cA4Kkc1K'
  ];
  for (const u of testUrls) {
    const r = await resolveRedirect(u);
    console.log(r);
  }
})();
