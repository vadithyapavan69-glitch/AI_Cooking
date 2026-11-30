import { INDIAN_CATALOGUE_RECIPES } from '../frontend/src/data/indianCatalogue.js';

const veganRecipes = INDIAN_CATALOGUE_RECIPES.filter(r => r.dietPreference === 'vegan');
console.log('List of 34 vegan recipes:');
veganRecipes.forEach(r => {
  console.log(`- [${r.id}] ${r.name} (${r.region}, ${r.mealType}, ${r.category})`);
});
