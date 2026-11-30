const https = require('https');
const fs = require('fs');
const path = require('path');

const url = 'https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fe/Dosa_preparation.ogv/Dosa_preparation.ogv.480p.vp9.webm';
const dest = path.join(__dirname, 'test_dosa.webm');

const file = fs.createWriteStream(dest);
const req = https.get(url, { headers: { 'User-Agent': 'AIMantraCookingApp/1.0 (educational-cooking-assistant; user-agent)' } }, (res) => {
  console.log('Status code:', res.statusCode);
  console.log('Content-type:', res.headers['content-type']);
  console.log('Content-length:', res.headers['content-length']);
  if (res.statusCode === 200) {
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log('Download finished. File size:', fs.statSync(dest).size);
    });
  } else {
    console.log('Failed with status:', res.statusCode);
  }
});
req.on('error', (err) => {
  console.error('Download error:', err.message);
});
