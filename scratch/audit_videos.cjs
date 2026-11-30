const fs = require('fs');

const content = fs.readFileSync('./frontend/src/data/indianCatalogue.ts', 'utf8');

// Find all occurrences of videoUrl
const lines = content.split('\n');
let currentRecipe = null;
const recipeVideos = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const idMatch = line.match(/id:\s*['"]([^'"]+)['"]/);
  if (idMatch) {
    currentRecipe = { id: idMatch[1], line: i + 1 };
  }
  const nameMatch = line.match(/name:\s*['"]([^'"]+)['"]/);
  if (nameMatch && currentRecipe && !currentRecipe.name) {
    currentRecipe.name = nameMatch[1];
  }
  const videoMatch = line.match(/videoUrl:\s*['"]([^'"]+)['"]/);
  if (videoMatch && currentRecipe) {
    currentRecipe.videoUrl = videoMatch[1];
    recipeVideos.push({ ...currentRecipe });
  }
}

console.log('Total recipes with videoUrl:', recipeVideos.length);
recipeVideos.forEach(r => {
  console.log(`- [${r.id}] ${r.name}: ${r.videoUrl}`);
});
