const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'frontend', 'src', 'data', 'indianCatalogue.ts');
const content = fs.readFileSync(filePath, 'utf8');

// Match recipe blocks or regex
const idMatches = content.match(/"id":\s*"([^"]+)"/g) || [];
console.log('Total "id": matches in file:', idMatches.length);

const ids = [];
const idRegex = /"id":\s*"([^"]+)"/g;
let m;
while ((m = idRegex.exec(content)) !== null) {
  ids.push(m[1]);
}
const uniqueIds = new Set(ids);
console.log('Unique ids:', uniqueIds.size);

// Regions
const regionRegex = /"region":\s*"([^"]+)"/g;
const regions = {};
while ((m = regionRegex.exec(content)) !== null) {
  regions[m[1]] = (regions[m[1]] || 0) + 1;
}
console.log('Region counts:', regions);

// Meal types
const mealRegex = /"mealType":\s*"([^"]+)"/g;
const meals = {};
while ((m = mealRegex.exec(content)) !== null) {
  meals[m[1]] = (meals[m[1]] || 0) + 1;
}
console.log('Meal counts:', meals);

// Category
const catRegex = /"category":\s*"([^"]+)"/g;
const categories = {};
while ((m = catRegex.exec(content)) !== null) {
  categories[m[1]] = (categories[m[1]] || 0) + 1;
}
console.log('Category counts:', categories);

// Diet
const dietRegex = /"dietaryType":\s*"([^"]+)"/g;
const diets = {};
while ((m = dietRegex.exec(content)) !== null) {
  diets[m[1]] = (diets[m[1]] || 0) + 1;
}
console.log('Diet counts:', diets);
