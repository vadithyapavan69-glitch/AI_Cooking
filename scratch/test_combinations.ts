import { INDIAN_CATALOGUE_RECIPES } from '../frontend/src/data/indianCatalogue.js';

// Vegan check
const ANIMAL_DAIRY_REGEX = /\b(milk|paneer|ghee|curd|yogurt|butter|cream|cheese|khoya|mawa|malai|egg|eggs|chicken|mutton|lamb|goat|fish|prawn|prawns|shrimp|crab|meat|beef|pork)\b/i;

export function isVeganRecipe(recipe: any): boolean {
  if (recipe.dietaryType === 'non-veg') return false;
  if (['chicken', 'mutton', 'fish', 'egg'].includes(recipe.dietPreference)) return false;

  return !recipe.ingredients.some((ing: any) => {
    const name = ing.name.toLowerCase();
    if (name.includes('coconut milk') || name.includes('almond milk') || name.includes('soy milk')) {
      return false;
    }
    // Allow optional/substitutable oil
    if (name.includes('ghee or oil') || name.includes('ghee / oil') || name.includes('ghee or peanut oil') || 
        name.includes('ghee or mustard oil') || name.includes('ghee or sesame oil') || name.includes('vegetable or chicken broth') ||
        name.includes('milk or water')) {
      return false;
    }
    return ANIMAL_DAIRY_REGEX.test(name);
  });
}

const meals = ['breakfast', 'lunch', 'dinner', 'snack'];
const diets = ['veg', 'non-veg', 'vegan'];
const regions = ['all', 'South Indian', 'North Indian', 'West Indian', 'East & Northeast'];

const categories = [
  'All Dishes',
  'Rice & Biryani',
  'Curry & Dal',
  'Breakfast & Tiffin',
  'Roti & Bread',
  'Snacks & Street Food',
  'Sweets & Desserts',
  'Fish & Seafood'
];

function matchesCategory(recipe: any, cat: string): boolean {
  if (cat === 'All Dishes') return true;
  const rc = recipe.category?.toLowerCase() || '';
  if (cat === 'Fish & Seafood') return rc === 'seafood' || rc === 'fish & seafood';
  if (cat === 'Roti & Bread') return rc === 'bread & roti' || rc === 'roti & bread';
  return rc === cat.toLowerCase();
}

console.log('Testing category availability for key combinations:\n');

for (const m of meals) {
  for (const d of diets) {
    const pool = INDIAN_CATALOGUE_RECIPES.filter(r => {
      if (r.mealType !== m) return false;
      if (d === 'veg') return r.dietaryType === 'veg';
      if (d === 'non-veg') return r.dietaryType === 'non-veg';
      if (d === 'vegan') return isVeganRecipe(r);
      return true;
    });

    const availableCats = categories.filter(cat => {
      if ((d === 'veg' || d === 'vegan') && cat === 'Fish & Seafood') return false;
      return pool.some(r => matchesCategory(r, cat));
    });

    console.log(`Meal: ${m.padEnd(9)} | Diet: ${d.padEnd(7)} | Total Matches: ${pool.length.toString().padEnd(2)} | Valid Categories: ${availableCats.join(', ')}`);
  }
}
