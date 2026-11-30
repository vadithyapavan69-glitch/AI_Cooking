const fs = require('fs');

const content = fs.readFileSync('./frontend/src/data/indianCatalogue.ts', 'utf8');

// Match recipes with "id", "name", and optionally "videoUrl"
const recipeBlocks = content.split(/\n\s*\{\s*\n\s*"id":/);

console.log('Total recipe blocks split:', recipeBlocks.length - 1);

const withVideo = [];
const withoutVideo = [];

for (let i = 1; i < recipeBlocks.length; i++) {
  const block = '{\n    "id":' + recipeBlocks[i];
  const idMatch = block.match(/"id":\s*"([^"]+)"/);
  const nameMatch = block.match(/"name":\s*"([^"]+)"/);
  const videoMatch = block.match(/"videoUrl":\s*"([^"]+)"/);
  const regionMatch = block.match(/"region":\s*"([^"]+)"/);
  const categoryMatch = block.match(/"category":\s*"([^"]+)"/);

  const id = idMatch ? idMatch[1] : `unknown-${i}`;
  const name = nameMatch ? nameMatch[1] : 'Unknown';
  const region = regionMatch ? regionMatch[1] : '';
  const category = categoryMatch ? categoryMatch[1] : '';

  if (videoMatch && videoMatch[1].trim()) {
    withVideo.push({ id, name, videoUrl: videoMatch[1], region, category });
  } else {
    withoutVideo.push({ id, name, region, category });
  }
}

console.log(`\nRecipes with videoUrl: ${withVideo.length}`);
withVideo.forEach(r => {
  console.log(`- [${r.id}] ${r.name} (${r.region} | ${r.category}) -> ${r.videoUrl}`);
});

console.log(`\nRecipes without videoUrl: ${withoutVideo.length}`);
