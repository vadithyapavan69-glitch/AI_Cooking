const fs = require('fs');
const content = fs.readFileSync('backend/src/catalogueData.ts', 'utf8');
const bStart = content.indexOf('export const INDIAN_CATALOGUE_RECIPES: Recipe[] = [');
const bEnd = content.indexOf('];\n\nexport const CATALOGUE_REVIEWS');
const recipes = JSON.parse(content.substring(bStart + 'export const INDIAN_CATALOGUE_RECIPES: Recipe[] = '.length, bEnd + 1));
console.log('Recipes in backend catalogueData.ts:', recipes.length);
