const https = require('https');
const fs = require('fs');
const path = require('path');

const dest = path.join(__dirname, '..', 'frontend', 'public', 'videos', 'previews', 'snacks-vada.webm');
const url = 'https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Preparation_of_vada_in_a_street_shop_near_Chikkalsandra%2C_Bannashankari%2C_Bangalore.webm/Preparation_of_vada_in_a_street_shop_near_Chikkalsandra%2C_Bannashankari%2C_Bangalore.webm.240p.vp9.webm';

console.log('Downloading vada clip to:', dest);
const file = fs.createWriteStream(dest);
https.get(url, {
  headers: {
    'User-Agent': 'AIMantraRecipeAssistant/1.0 (https://github.com/aimantra/cooking; contact@aimantra.org) Node.js/24.15.0'
  }
}, (res) => {
  console.log('Status code:', res.statusCode);
  if (res.statusCode === 200) {
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log('Download complete. File size:', fs.statSync(dest).size);
    });
  } else {
    file.close();
    fs.unlinkSync(dest);
    console.error('Download failed with status:', res.statusCode);
  }
}).on('error', (err) => {
  console.error('Error downloading:', err);
});
