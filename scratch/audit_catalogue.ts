import { INDIAN_CATALOGUE_RECIPES } from '../frontend/src/data/indianCatalogue.js';

console.log('=== AUDITING CATALOGUE FOR WIZARD REQUIREMENTS ===');
console.log('Total Recipes:', INDIAN_CATALOGUE_RECIPES.length);

// 1. Region check
const validRegions = ['South Indian', 'North Indian', 'West Indian', 'East & Northeast'];
const regionCounts: Record<string, number> = {
  'all': INDIAN_CATALOGUE_RECIPES.length
};
validRegions.forEach(r => regionCounts[r] = 0);

INDIAN_CATALOGUE_RECIPES.forEach(r => {
  if (r.region && regionCounts[r.region] !== undefined) {
    regionCounts[r.region]++;
  } else {
    console.warn('Unknown or missing region:', r.id, r.name, r.region);
  }
});
console.log('Region Counts:');
console.table(regionCounts);

// 2. Meal Type check
const mealCounts: Record<string, number> = {};
INDIAN_CATALOGUE_RECIPES.forEach(r => {
  mealCounts[r.mealType || 'missing'] = (mealCounts[r.mealType || 'missing'] || 0) + 1;
});
console.log('Meal Type Counts:');
console.table(mealCounts);

// 3. Food Preference check
const dietCounts: Record<string, number> = {};
INDIAN_CATALOGUE_RECIPES.forEach(r => {
  dietCounts[r.dietPreference || 'missing'] = (dietCounts[r.dietPreference || 'missing'] || 0) + 1;
});
console.log('Diet Preference Counts:');
console.table(dietCounts);

// 4. Animal ingredients audit for Vegan recipes
const dairyOrAnimalKeywords = [
  'milk', 'paneer', 'ghee', 'curd', 'yogurt', 'butter', 'cream', 'cheese', 'khoya', 'mawa', 'dairy',
  'egg', 'chicken', 'mutton', 'lamb', 'goat', 'fish', 'prawn', 'shrimp', 'crab', 'meat', 'beef', 'pork'
];

let veganFlaggedWithAnimal = 0;
INDIAN_CATALOGUE_RECIPES.forEach(r => {
  const isVegan = r.dietPreference === 'vegan';
  const hasAnimal = r.ingredients.some(ing => {
    const name = ing.name.toLowerCase();
    return dairyOrAnimalKeywords.some(kw => new RegExp(`\\b${kw}\\b`, 'i').test(name));
  });

  if (isVegan && hasAnimal) {
    console.warn(`Vegan recipe ${r.id} (${r.name}) contains animal ingredient:`, r.ingredients.filter(ing => {
      const name = ing.name.toLowerCase();
      return dairyOrAnimalKeywords.some(kw => new RegExp(`\\b${kw}\\b`, 'i').test(name));
    }).map(i => i.name));
    veganFlaggedWithAnimal++;
  }
});
console.log(`Total Vegan recipes flagged with animal ingredients: ${veganFlaggedWithAnimal}`);

// 5. Category breakdown
const catCounts: Record<string, number> = {};
INDIAN_CATALOGUE_RECIPES.forEach(r => {
  catCounts[r.category || 'missing'] = (catCounts[r.category || 'missing'] || 0) + 1;
});
console.log('Category Counts:');
console.table(catCounts);
