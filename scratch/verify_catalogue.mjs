import pkg from '../backend/dist/catalogueData.js';
const { INDIAN_RECIPE_CATALOGUE, filterCatalogue, recommendByPantry } = pkg;

console.log('--- 1. CATALOGUE STATISTICAL INTEGRITY AUDIT ---');
console.log(`Total recipes in catalogue: ${INDIAN_RECIPE_CATALOGUE.length}`);

// Region Breakdown
const regionCounts = {};
const dietCounts = {};
const mealTypeCounts = {};
const categoryCounts = {};

let missingTe = 0;
let missingHi = 0;
let missingImage = 0;
let missingStepDetails = 0;
let missingIngredients = 0;

for (const recipe of INDIAN_RECIPE_CATALOGUE) {
  regionCounts[recipe.region] = (regionCounts[recipe.region] || 0) + 1;
  dietCounts[recipe.dietPreference] = (dietCounts[recipe.dietPreference] || 0) + 1;
  mealTypeCounts[recipe.mealType] = (mealTypeCounts[recipe.mealType] || 0) + 1;
  categoryCounts[recipe.category] = (categoryCounts[recipe.category] || 0) + 1;

  if (!recipe.nameTe || recipe.nameTe.trim() === '') missingTe++;
  if (!recipe.nameHi || recipe.nameHi.trim() === '') missingHi++;
  if (!recipe.imageUrl || recipe.imageUrl.trim() === '') missingImage++;
  if (!recipe.ingredients || recipe.ingredients.length === 0) missingIngredients++;

  for (const step of recipe.steps) {
    if (!step.durationSeconds || step.durationSeconds <= 0 || !step.heatLevel || !step.tips) {
      missingStepDetails++;
    }
  }
}

console.log('\nRegion Breakdown:');
console.table(regionCounts);

console.log('\nDiet Preference Breakdown:');
console.table(dietCounts);

console.log('\nMeal Type Breakdown:');
console.table(mealTypeCounts);

console.log('\nData Completeness:');
console.log(`Missing Telugu Names: ${missingTe}`);
console.log(`Missing Hindi Names: ${missingHi}`);
console.log(`Missing Images: ${missingImage}`);
console.log(`Missing Ingredients: ${missingIngredients}`);
console.log(`Missing Step Details (duration/heat/tips): ${missingStepDetails}`);

console.log('\n--- 2. FILTERING & SEARCH VALIDATION ---');
const southIndian = filterCatalogue({ region: 'South Indian' });
console.log(`South Indian recipes: ${southIndian.length}`);

const biryanis = filterCatalogue({ search: 'biryani' });
console.log(`Biryani search results: ${biryanis.length} (e.g. ${biryanis.map(b => b.name).join(', ')})`);

const telanganaDishes = filterCatalogue({ search: 'Telangana' });
console.log(`Telangana / Hyderabadi matches: ${telanganaDishes.length}`);

const vegDinner = filterCatalogue({ dietPreference: 'vegetarian', mealType: 'dinner' });
console.log(`Vegetarian dinner options: ${vegDinner.length}`);

console.log('\n--- 3. PANTRY RECOMMENDATION ENGINE VALIDATION ---');
const pantry = ['toor dal', 'mustard seeds', 'curry leaves', 'tamarind', 'tomato'];
const recommended = recommendByPantry(pantry);
console.log(`Recommendations for [${pantry.join(', ')}]:`);
recommended.slice(0, 5).forEach((rec, idx) => {
  console.log(` ${idx + 1}. ${rec.recipe.name} (${rec.recipe.nameTe}) - Match: ${rec.matchPercentage}% (${rec.matchedIngredients.join(', ')})`);
});

console.log('\n--- 4. AUDIT COMPLETED SUCCESSFULLY ---');
