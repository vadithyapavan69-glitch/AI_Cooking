const https = require('https');
const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'frontend', 'public', 'videos', 'previews');

const clips = [
  {
    name: 'lunch-maize.webm',
    url: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0d/A_maize_dish_making_by_roadside_vendor.ogv/A_maize_dish_making_by_roadside_vendor.ogv.240p.vp9.webm'
  },
  {
    name: 'roti-gujarati.webm',
    url: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/8/81/2_layered_Gujarati_Roti_05.webm/2_layered_Gujarati_Roti_05.webm.240p.vp9.webm'
  },
  {
    name: 'curry-simmer.webm',
    url: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/d/de/Maldivian_Healthy_Eggplant_Curry_-_Maldives_Recipes.webm/Maldivian_Healthy_Eggplant_Curry_-_Maldives_Recipes.webm.240p.vp9.webm'
  },
  {
    name: 'rice-cooking.webm',
    url: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f0/Rice_Cooking_on_a_gas_stove.webm/Rice_Cooking_on_a_gas_stove.webm.240p.vp9.webm'
  },
  {
    name: 'biryani-cooking.webm',
    url: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d5/Outdoor_Biryani_Cooking_-_Chendua_-_North_24_Parganas_20180107162843.webm/Outdoor_Biryani_Cooking_-_Chendua_-_North_24_Parganas_20180107162843.webm.240p.vp9.webm'
  }
];

function downloadFile(clip) {
  return new Promise((resolve) => {
    const dest = path.join(targetDir, clip.name);
    console.log(`Downloading ${clip.name}...`);
    const file = fs.createWriteStream(dest);
    const req = https.get(clip.url, {
      headers: {
        'User-Agent': 'AIMantraRecipeAssistant/1.0 (https://github.com/aimantra/cooking; contact@aimantra.org) Node.js/24.15.0',
        'Accept': 'video/webm,video/*;q=0.9,*/*;q=0.8'
      }
    }, (res) => {
      if (res.statusCode === 200) {
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          const sz = fs.statSync(dest).size;
          console.log(`Saved ${clip.name} (${sz} bytes)`);
          resolve(true);
        });
      } else {
        console.log(`Failed ${clip.name}: HTTP ${res.statusCode}`);
        file.close();
        if (fs.existsSync(dest)) fs.unlinkSync(dest);
        resolve(false);
      }
    });
    req.on('error', (e) => {
      console.log(`Error ${clip.name}:`, e.message);
      file.close();
      if (fs.existsSync(dest)) fs.unlinkSync(dest);
      resolve(false);
    });
  });
}

(async () => {
  for (const c of clips) {
    await downloadFile(c);
    await new Promise(r => setTimeout(r, 600));
  }
})();
