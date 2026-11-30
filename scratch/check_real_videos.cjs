const fs = require('fs');

const content = fs.readFileSync('./frontend/src/data/indianCatalogue.ts', 'utf8');
const start = content.indexOf('export const INDIAN_CATALOGUE_RECIPES: Recipe[] = [');
const end = content.indexOf('];\n\nexport interface CatalogueFilterOptions');

const recipes = JSON.parse(content.substring(start + 'export const INDIAN_CATALOGUE_RECIPES: Recipe[] = '.length, end + 1));

console.log(`Total recipes parsed: ${recipes.length}`);

const withVideo = recipes.filter(r => r.videoUrl);
const withoutVideo = recipes.filter(r => !r.videoUrl);

console.log(`\nRecipes WITH videoUrl (${withVideo.length}):`);
withVideo.forEach(r => {
  console.log(`- [${r.id}] ${r.name}`);
  console.log(`  videoUrl: ${r.videoUrl}`);
  console.log(`  attribution: ${r.videoAttribution}`);
  if (r.previewVideoUrl) console.log(`  previewVideoUrl: ${r.previewVideoUrl}`);
});

console.log(`\nRecipes WITHOUT videoUrl: ${withoutVideo.length}`);
