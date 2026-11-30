const https = require('https');

const url = 'https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fe/Dosa_preparation.ogv/Dosa_preparation.ogv.480p.vp9.webm';

const req = https.request(url, {
  method: 'GET',
  headers: {
    'User-Agent': 'AIMantraRecipeAssistant/1.0 (https://github.com/aimantra/cooking; contact@aimantra.org) Node.js/24.15.0',
    'Accept': 'video/webm,video/*;q=0.9,*/*;q=0.8'
  }
}, (res) => {
  console.log('Status:', res.statusCode);
  console.log('Headers:', res.headers);
  res.destroy();
});
req.on('error', e => console.log('Err:', e.message));
req.end();
