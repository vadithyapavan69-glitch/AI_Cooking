const fs = require('fs');

const filePath = './frontend/src/data/indianCatalogue.ts';
const content = fs.readFileSync(filePath, 'utf8');

const VERIFIED_RECIPE_VIDEOS = {
  'sample-tomato-pappu': {
    videoUrl: 'https://www.youtube.com/embed/qcl4ULYhjDg',
    videoType: 'youtube',
    videoSource: "Hebbar's Kitchen",
    videoAttribution: 'Andhra Tomato Pappu Dal preparation tutorial by Hebbars Kitchen',
    videoPoster: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
  },
  'ind-hyderabadi-chicken-biryani': {
    videoUrl: 'https://www.youtube.com/embed/02cOFpsJDso',
    previewVideoUrl: '/videos/previews/biryani-cooking.webm',
    videoType: 'youtube',
    videoSource: 'Get Curried',
    videoAttribution: 'Royal Hyderabadi Dum Biryani cooking masterclass by Get Curried',
    videoPoster: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80'
  },
  'ind-tamil-classic-masala-dosa': {
    videoUrl: 'https://www.youtube.com/embed/XGqr7DqaHqA',
    previewVideoUrl: '/videos/previews/breakfast-preview.webm',
    videoType: 'youtube',
    videoSource: "Hebbar's Kitchen",
    videoAttribution: 'Crispy South Indian Masala Dosa & Batter preparation guide by Hebbars Kitchen',
    videoPoster: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  },
  'ind-tamil-kanchipuram-idli': {
    videoUrl: 'https://www.youtube.com/embed/G3-FcHybhjk',
    previewVideoUrl: '/videos/previews/idiyappam-preview.webm',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Fluffy Soft Temple Idli & Sambar Breakfast tutorial by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  },
  'ind-tamil-medu-vada-sambar': {
    videoUrl: 'https://www.youtube.com/embed/ng3_Q8G6KGs',
    previewVideoUrl: '/videos/previews/snacks-vada.webm',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Crispy Medu Vada / Urad Dal Vada preparation by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80'
  },
  'ind-punjabi-butter-chicken': {
    videoUrl: 'https://www.youtube.com/embed/a03U45jFxOI',
    videoType: 'youtube',
    videoSource: 'Varun Inamdar (The Bombay Chef)',
    videoAttribution: 'Restaurant Style Murgh Makhani / Butter Chicken by Varun Inamdar',
    videoPoster: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80'
  },
  'ind-punjabi-dal-makhani': {
    videoUrl: 'https://www.youtube.com/embed/dOiwccflDkY',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Dhabe Wali Authentic Slow-Cooked Dal Makhani by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
  },
  'ind-punjabi-amritsari-chole': {
    videoUrl: 'https://www.youtube.com/embed/UJCzkpCqSGI',
    videoType: 'youtube',
    videoSource: 'Varun Inamdar (Rajshri Food)',
    videoAttribution: 'Authentic Amritsari Pindi Chole preparation tutorial by Varun Inamdar',
    videoPoster: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80'
  },
  'ind-delhi-chole-bhature': {
    videoUrl: 'https://www.youtube.com/embed/UJCzkpCqSGI',
    videoType: 'youtube',
    videoSource: 'Varun Inamdar (Rajshri Food)',
    videoAttribution: 'Delhi Style Chole Bhature Masterclass by Varun Inamdar',
    videoPoster: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80'
  },
  'ind-punjabi-paneer-tikka-masala': {
    videoUrl: 'https://www.youtube.com/embed/a30BLUQiFoc',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Restaurant style Paneer Butter Masala by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80'
  },
  'ind-punjabi-rajma-masala': {
    videoUrl: 'https://www.youtube.com/embed/e7N93e5dKtM',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Punjabi Tariwale Rajma Chawal Recipe RB Style by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
  },
  'ind-punjabi-aloo-paratha': {
    videoUrl: 'https://www.youtube.com/embed/j3pDXY9fqSo',
    previewVideoUrl: '/videos/previews/roti-gujarati.webm',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Authentic Mom-Style Crispy Aloo Paratha with Makhan by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80'
  },
  'ind-punjabi-gulab-jamun': {
    videoUrl: 'https://www.youtube.com/embed/gR75urPSOkI',
    videoType: 'youtube',
    videoSource: 'Varun Inamdar (Rajshri Food)',
    videoAttribution: 'Traditional Shahi Khoya Gulab Jamun dessert tutorial by Varun Inamdar',
    videoPoster: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  },
  'ind-maha-misal-pav': {
    videoUrl: 'https://www.youtube.com/embed/R1AfI17BzZs',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Fiery Kolhapuri Kat Misal Pav street-food tutorial by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80'
  },
  'ind-maha-vada-pav': {
    videoUrl: 'https://www.youtube.com/embed/lrAzNrre5oo',
    previewVideoUrl: '/videos/previews/snacks-paniyaram.webm',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Chowpatty Style Spicy Batata Vada Pav by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80'
  },
  'ind-maha-pav-bhaji': {
    videoUrl: 'https://www.youtube.com/embed/rSLiOqJ2egU',
    videoType: 'youtube',
    videoSource: 'Varun Inamdar (Rajshri Food)',
    videoAttribution: 'Mumbai Chowpatty Butter Pav Bhaji recipe by Varun Inamdar',
    videoPoster: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80'
  },
  'ind-maha-kanda-poha': {
    videoUrl: 'https://www.youtube.com/embed/LAcFkm5Soq8',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Authentic Maharashtrian Kanda Poha breakfast recipe by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  },
  'ind-goan-fish-curry': {
    videoUrl: 'https://www.youtube.com/embed/UXDDeLopMwY',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Coastal Coconut Fish Curry (Xitt Codi style) by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  },
  'ind-gujarati-khaman-dhokla': {
    videoUrl: 'https://www.youtube.com/embed/Vm2nwo8UhJ4',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Authentic Gujarati Steamed Dhokla / Khaman recipe by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  },
  'ind-bengali-sponge-rasgulla': {
    videoUrl: 'https://www.youtube.com/embed/1aANXUEK7wk',
    previewVideoUrl: '/videos/previews/sweets-jalebi.webm',
    videoType: 'youtube',
    videoSource: 'Smita Deo (Get Curried)',
    videoAttribution: 'Authentic Kolkata Spongy Rosogolla sweet making by Smita Deo',
    videoPoster: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  }
};

// Split by recipe delimiter
const header = content.slice(0, content.indexOf('\n  {\n    "id":'));
const body = content.slice(content.indexOf('\n  {\n    "id":') + 1);

const parts = body.split(/\n  \{\n    "id":/);
console.log('Total recipe parts:', parts.length - 1);

const newParts = [parts[0]];
let matched = 0;

for (let i = 1; i < parts.length; i++) {
  let block = '    "id":' + parts[i];

  // Strip all video fields from block
  block = block.replace(/\n\s*"videoUrl":\s*"[^"]*",?/g, '');
  block = block.replace(/\n\s*"previewVideoUrl":\s*"[^"]*",?/g, '');
  block = block.replace(/\n\s*"videoPoster":\s*"[^"]*",?/g, '');
  block = block.replace(/\n\s*"videoType":\s*"[^"]*",?/g, '');
  block = block.replace(/\n\s*"videoSource":\s*"[^"]*",?/g, '');
  block = block.replace(/\n\s*"videoAttribution":\s*"[^"]*",?/g, '');

  const idMatch = block.match(/"id":\s*"([^"]+)"/);
  const recipeId = idMatch ? idMatch[1] : null;

  if (recipeId && VERIFIED_RECIPE_VIDEOS[recipeId]) {
    const v = VERIFIED_RECIPE_VIDEOS[recipeId];
    const insertion = [
      `\n    "videoUrl": "${v.videoUrl}",`,
      v.previewVideoUrl ? `\n    "previewVideoUrl": "${v.previewVideoUrl}",` : '',
      `\n    "videoPoster": "${v.videoPoster}",`,
      `\n    "videoType": "${v.videoType}",`,
      `\n    "videoSource": "${v.videoSource.replace(/"/g, '\\"')}",`,
      `\n    "videoAttribution": "${v.videoAttribution.replace(/"/g, '\\"')}",`
    ].filter(Boolean).join('');

    // Insert right after "mealType": "...",
    block = block.replace(/("mealType":\s*"[^"]*",)/, `$1${insertion}`);
    matched++;
    console.log(`Matched and injected video for: ${recipeId}`);
  }

  newParts.push(block);
}

const finalContent = header + '\n  {\n' + newParts.slice(1).join('\n  {\n');
fs.writeFileSync(filePath, finalContent, 'utf8');
console.log(`Successfully updated catalogue! Injected ${matched} videos.`);
