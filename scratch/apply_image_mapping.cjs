const fs = require('fs');
const path = require('path');

const mapping = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'recipe_image_mapping.json'), 'utf8'));

// 1. Update backend/src/catalogueData.ts
const backendPath = path.resolve(__dirname, '../backend/src/catalogueData.ts');
let backendContent = fs.readFileSync(backendPath, 'utf8');

const bStart = backendContent.indexOf('export const INDIAN_CATALOGUE_RECIPES: Recipe[] = [');
const bEnd = backendContent.indexOf('];\n\nexport const CATALOGUE_REVIEWS');

if (bStart === -1 || bEnd === -1) {
  console.error('Cannot find bounds in backend/src/catalogueData.ts');
  process.exit(1);
}

const backendRecipes = JSON.parse(backendContent.substring(bStart + 'export const INDIAN_CATALOGUE_RECIPES: Recipe[] = '.length, bEnd + 1));

let bUpdated = 0;
for (const recipe of backendRecipes) {
  if (mapping[recipe.id]) {
    recipe.imageUrl = mapping[recipe.id].imageUrl;
    recipe.imageSource = mapping[recipe.id].imageSource;
    bUpdated++;
  }
}

const updatedBackendContent = backendContent.substring(0, bStart + 'export const INDIAN_CATALOGUE_RECIPES: Recipe[] = '.length) +
  JSON.stringify(backendRecipes, null, 2) +
  backendContent.substring(bEnd + 1);

fs.writeFileSync(backendPath, updatedBackendContent, 'utf8');
console.log(`Updated ${bUpdated} recipes in backend/src/catalogueData.ts with unique authentic images!`);

// 2. Update frontend/src/data/indianCatalogue.ts
const frontendPath = path.resolve(__dirname, '../frontend/src/data/indianCatalogue.ts');
let frontendContent = fs.readFileSync(frontendPath, 'utf8');

const fStart = frontendContent.indexOf('export const INDIAN_CATALOGUE_RECIPES: Recipe[] = [');
const fEnd = frontendContent.indexOf('];\n\nexport interface CatalogueFilterOptions');

if (fStart === -1 || fEnd === -1) {
  console.error('Cannot find bounds in frontend/src/data/indianCatalogue.ts');
  process.exit(1);
}

const updatedFrontendContent = frontendContent.substring(0, fStart + 'export const INDIAN_CATALOGUE_RECIPES: Recipe[] = '.length) +
  JSON.stringify(backendRecipes, null, 2) +
  frontendContent.substring(fEnd + 1);

fs.writeFileSync(frontendPath, updatedFrontendContent, 'utf8');
console.log(`Updated ${bUpdated} recipes in frontend/src/data/indianCatalogue.ts with unique authentic images!`);

// 3. Update backend/data/community_recipes.json
const commPath = path.resolve(__dirname, '../backend/data/community_recipes.json');
if (fs.existsSync(commPath)) {
  const commRecipes = JSON.parse(fs.readFileSync(commPath, 'utf8'));
  for (const recipe of commRecipes) {
    if (mapping[recipe.id]) {
      recipe.imageUrl = mapping[recipe.id].imageUrl;
      recipe.imageSource = mapping[recipe.id].imageSource;
    }
  }
  fs.writeFileSync(commPath, JSON.stringify(commRecipes, null, 2), 'utf8');
  console.log('Updated backend/data/community_recipes.json with unique authentic images!');
}
