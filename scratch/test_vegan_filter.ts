import { INDIAN_CATALOGUE_RECIPES } from '../frontend/src/data/indianCatalogue.js';

// Strict animal/dairy keywords
const ANIMAL_DAIRY_REGEX = /\b(milk|paneer|ghee|curd|yogurt|butter|cream|cheese|khoya|mawa|malai|egg|eggs|chicken|mutton|lamb|goat|fish|prawn|prawns|shrimp|crab|meat|beef|pork)\b/i;

function hasAnimalIngredient(recipe: any): boolean {
  if (recipe.dietaryType === 'non-veg') return true;
  if (['chicken', 'mutton', 'fish', 'egg'].includes(recipe.dietPreference)) return true;

  return recipe.ingredients.some((ing: any) => {
    const name = ing.name.toLowerCase();
    // Exclude plant-based milks like coconut milk, almond milk, soy milk
    if (name.includes('coconut milk') || name.includes('almond milk') || name.includes('soy milk')) {
      return false;
    }
    // Check if ingredient strictly requires animal product without an oil/vegan alternative
    // For example: "Ghee or Oil" allows vegan preparation, but "Pure Desi Ghee & Mustard Seeds" does not.
    if (name.includes('ghee or oil') || name.includes('ghee / oil') || name.includes('ghee or peanut oil') || 
        name.includes('ghee or mustard oil') || name.includes('ghee or sesame oil') || name.includes('vegetable or chicken broth')) {
      return false; // Can be cooked vegan
    }
    if (name.includes('milk or water')) {
      return false; // Can be cooked with water
    }
    return ANIMAL_DAIRY_REGEX.test(name);
  });
}

const veganEligible = INDIAN_CATALOGUE_RECIPES.filter(r => !hasAnimalIngredient(r) && (r.dietPreference === 'vegan' || r.dietaryType === 'veg'));
console.log('Total vegan-eligible recipes:', veganEligible.length);

const strictlyMarkedVegan = INDIAN_CATALOGUE_RECIPES.filter(r => r.dietPreference === 'vegan' && !hasAnimalIngredient(r));
console.log('Strictly marked vegan and no animal ingredients:', strictlyMarkedVegan.length);

const nonVeganMarked = INDIAN_CATALOGUE_RECIPES.filter(r => r.dietPreference === 'vegan' && hasAnimalIngredient(r));
console.log('Marked vegan but has mandatory dairy/animal:', nonVeganMarked.map(r => ({ id: r.id, name: r.name })));
