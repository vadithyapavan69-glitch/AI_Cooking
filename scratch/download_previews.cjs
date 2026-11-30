const https = require('https');
const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'frontend', 'public', 'videos', 'previews');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const clips = [
  {
    name: 'breakfast-preview.webm',
    url: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fe/Dosa_preparation.ogv/Dosa_preparation.ogv.240p.vp9.webm'
  },
  {
    name: 'snacks-paniyaram.webm',
    url: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5a/A_video_of_Paniyaram_Making.ogv/A_video_of_Paniyaram_Making.ogv.240p.vp9.webm'
  },
  {
    name: 'sweets-jalebi.webm',
    url: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/c/cc/Jalebi_being_prepared%2C_Bangalore.webm/Jalebi_being_prepared%2C_Bangalore.webm.240p.vp9.webm'
  },
  {
    name: 'bread-tandoor.webm',
    url: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2b/Making_tandoori_bread_in_Old_Delhi.ogv/Making_tandoori_bread_in_Old_Delhi.ogv.240p.vp9.webm'
  },
  {
    name: 'snacks-murukku.webm',
    url: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ee/Avideo_on_Making_of_Murukku.ogv/Avideo_on_Making_of_Murukku.ogv.240p.vp9.webm'
  },
  {
    name: 'idiyappam-preview.webm',
    url: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f2/IdiyappamMaking.ogv/IdiyappamMaking.ogv.240p.vp9.webm'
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
    // Be polite to Wikimedia API with a short pause
    await new Promise(r => setTimeout(r, 600));
  }
})();
