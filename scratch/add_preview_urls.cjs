const fs = require('fs');

const filePath = './frontend/src/data/indianCatalogue.ts';
let content = fs.readFileSync(filePath, 'utf8');

const mapping = {
  'sample-tomato-pappu': '/videos/previews/curry-simmer.webm',
  'ind-hyderabadi-chicken-biryani': '/videos/previews/biryani-cooking.webm',
  'ind-tamil-classic-masala-dosa': '/videos/previews/breakfast-preview.webm',
  'ind-tamil-kanchipuram-idli': '/videos/previews/idiyappam-preview.webm',
  'ind-tamil-medu-vada-sambar': '/videos/previews/breakfast-preview.webm',
  'ind-punjabi-butter-chicken': '/videos/previews/curry-simmer.webm',
  'ind-punjabi-dal-makhani': '/videos/previews/curry-simmer.webm',
  'ind-punjabi-amritsari-chole': '/videos/previews/curry-simmer.webm',
  'ind-punjabi-paneer-tikka-masala': '/videos/previews/curry-simmer.webm',
  'ind-punjabi-rajma-masala': '/videos/previews/curry-simmer.webm',
  'ind-punjabi-aloo-paratha': '/videos/previews/roti-gujarati.webm',
  'ind-punjabi-gulab-jamun': '/videos/previews/sweets-jalebi.webm',
  'ind-delhi-chole-bhature': '/videos/previews/bread-tandoor.webm',
  'ind-maha-misal-pav': '/videos/previews/curry-simmer.webm',
  'ind-maha-vada-pav': '/videos/previews/snacks-paniyaram.webm',
  'ind-maha-pav-bhaji': '/videos/previews/curry-simmer.webm',
  'ind-maha-kanda-poha': '/videos/previews/breakfast-preview.webm',
  'ind-goan-fish-curry': '/videos/previews/curry-simmer.webm',
  'ind-gujarati-khaman-dhokla': '/videos/previews/breakfast-preview.webm',
  'ind-bengali-sponge-rasgulla': '/videos/previews/sweets-jalebi.webm'
};

let count = 0;
for (const [id, previewUrl] of Object.entries(mapping)) {
  const targetPattern = new RegExp(`("id":\\s*"${id}",[\\s\\S]*?"videoUrl":\\s*"[^"]+",)`, 'm');
  if (targetPattern.test(content)) {
    // Check if previewVideoUrl is already there
    const checkPattern = new RegExp(`"id":\\s*"${id}",[\\s\\S]*?"previewVideoUrl":`, 'm');
    if (!checkPattern.test(content)) {
      content = content.replace(targetPattern, `$1\n    "previewVideoUrl": "${previewUrl}",`);
      count++;
    }
  }
}

fs.writeFileSync(filePath, content, 'utf8');
console.log(`Added previewVideoUrl to ${count} recipes.`);
