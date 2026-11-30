import { Recipe, MacroNutrition, NutritionAnalysis, HealthierAlternative } from './types.js';

interface IngredientNutrientDef {
  caloriesPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
  fatPer100g: number;
  fibrePer100g: number;
  sugarPer100g: number;
  typicalUnitGrams?: number; // e.g. 1 piece onion = ~110g, 1 egg = 50g
}

// Comprehensive Nutritional Reference Database based on standard NIN (ICMR) & USDA food composition
export const INGREDIENT_NUTRITION_DB: Record<string, IngredientNutrientDef> = {
  // Grains & Flours
  'rice': { caloriesPer100g: 360, proteinPer100g: 7.0, carbsPer100g: 79.0, fatPer100g: 0.7, fibrePer100g: 1.3, sugarPer100g: 0.1, typicalUnitGrams: 180 },
  'basmati rice': { caloriesPer100g: 355, proteinPer100g: 7.5, carbsPer100g: 78.0, fatPer100g: 0.6, fibrePer100g: 1.4, sugarPer100g: 0.1, typicalUnitGrams: 180 },
  'atta': { caloriesPer100g: 340, proteinPer100g: 12.0, carbsPer100g: 71.0, fatPer100g: 1.7, fibrePer100g: 10.5, sugarPer100g: 0.4, typicalUnitGrams: 120 },
  'wheat flour': { caloriesPer100g: 340, proteinPer100g: 12.0, carbsPer100g: 71.0, fatPer100g: 1.7, fibrePer100g: 10.5, sugarPer100g: 0.4, typicalUnitGrams: 120 },
  'maida': { caloriesPer100g: 364, proteinPer100g: 10.3, carbsPer100g: 76.3, fatPer100g: 1.0, fibrePer100g: 2.7, sugarPer100g: 0.3, typicalUnitGrams: 125 },
  'all purpose flour': { caloriesPer100g: 364, proteinPer100g: 10.3, carbsPer100g: 76.3, fatPer100g: 1.0, fibrePer100g: 2.7, sugarPer100g: 0.3, typicalUnitGrams: 125 },
  'poha': { caloriesPer100g: 350, proteinPer100g: 6.6, carbsPer100g: 77.0, fatPer100g: 1.2, fibrePer100g: 2.0, sugarPer100g: 0.2, typicalUnitGrams: 100 },
  'rava': { caloriesPer100g: 360, proteinPer100g: 12.7, carbsPer100g: 72.8, fatPer100g: 1.1, fibrePer100g: 3.9, sugarPer100g: 0.4, typicalUnitGrams: 160 },
  'semolina': { caloriesPer100g: 360, proteinPer100g: 12.7, carbsPer100g: 72.8, fatPer100g: 1.1, fibrePer100g: 3.9, sugarPer100g: 0.4, typicalUnitGrams: 160 },
  'oats': { caloriesPer100g: 389, proteinPer100g: 16.9, carbsPer100g: 66.3, fatPer100g: 6.9, fibrePer100g: 10.6, sugarPer100g: 0.8, typicalUnitGrams: 80 },

  // Lentils & Legumes (Dals)
  'toor dal': { caloriesPer100g: 343, proteinPer100g: 22.0, carbsPer100g: 62.0, fatPer100g: 1.5, fibrePer100g: 15.0, sugarPer100g: 2.0, typicalUnitGrams: 200 },
  'dal': { caloriesPer100g: 340, proteinPer100g: 22.0, carbsPer100g: 61.0, fatPer100g: 1.5, fibrePer100g: 14.0, sugarPer100g: 2.0, typicalUnitGrams: 200 },
  'moong dal': { caloriesPer100g: 347, proteinPer100g: 24.0, carbsPer100g: 60.0, fatPer100g: 1.2, fibrePer100g: 16.0, sugarPer100g: 2.0, typicalUnitGrams: 200 },
  'chana dal': { caloriesPer100g: 360, proteinPer100g: 20.0, carbsPer100g: 60.0, fatPer100g: 5.6, fibrePer100g: 18.0, sugarPer100g: 2.5, typicalUnitGrams: 200 },
  'urad dal': { caloriesPer100g: 341, proteinPer100g: 25.0, carbsPer100g: 59.0, fatPer100g: 1.6, fibrePer100g: 18.0, sugarPer100g: 1.5, typicalUnitGrams: 200 },
  'chickpeas': { caloriesPer100g: 364, proteinPer100g: 19.0, carbsPer100g: 61.0, fatPer100g: 6.0, fibrePer100g: 17.0, sugarPer100g: 10.0, typicalUnitGrams: 180 },
  'chana': { caloriesPer100g: 364, proteinPer100g: 19.0, carbsPer100g: 61.0, fatPer100g: 6.0, fibrePer100g: 17.0, sugarPer100g: 10.0, typicalUnitGrams: 180 },
  'kidney beans': { caloriesPer100g: 333, proteinPer100g: 24.0, carbsPer100g: 60.0, fatPer100g: 0.8, fibrePer100g: 25.0, sugarPer100g: 2.2, typicalUnitGrams: 180 },
  'rajma': { caloriesPer100g: 333, proteinPer100g: 24.0, carbsPer100g: 60.0, fatPer100g: 0.8, fibrePer100g: 25.0, sugarPer100g: 2.2, typicalUnitGrams: 180 },

  // Dairy & Proteins
  'paneer': { caloriesPer100g: 296, proteinPer100g: 18.3, carbsPer100g: 4.5, fatPer100g: 22.0, fibrePer100g: 0.0, sugarPer100g: 2.0, typicalUnitGrams: 200 },
  'milk': { caloriesPer100g: 61, proteinPer100g: 3.2, carbsPer100g: 4.8, fatPer100g: 3.3, fibrePer100g: 0.0, sugarPer100g: 4.8, typicalUnitGrams: 240 },
  'curd': { caloriesPer100g: 65, proteinPer100g: 4.0, carbsPer100g: 4.5, fatPer100g: 3.5, fibrePer100g: 0.0, sugarPer100g: 4.0, typicalUnitGrams: 200 },
  'yogurt': { caloriesPer100g: 65, proteinPer100g: 4.0, carbsPer100g: 4.5, fatPer100g: 3.5, fibrePer100g: 0.0, sugarPer100g: 4.0, typicalUnitGrams: 200 },
  'ghee': { caloriesPer100g: 900, proteinPer100g: 0.0, carbsPer100g: 0.0, fatPer100g: 100.0, fibrePer100g: 0.0, sugarPer100g: 0.0, typicalUnitGrams: 15 },
  'butter': { caloriesPer100g: 717, proteinPer100g: 0.9, carbsPer100g: 0.1, fatPer100g: 81.1, fibrePer100g: 0.0, sugarPer100g: 0.1, typicalUnitGrams: 15 },
  'cream': { caloriesPer100g: 345, proteinPer100g: 2.1, carbsPer100g: 2.7, fatPer100g: 37.0, fibrePer100g: 0.0, sugarPer100g: 2.5, typicalUnitGrams: 30 },
  'cheese': { caloriesPer100g: 350, proteinPer100g: 22.0, carbsPer100g: 2.0, fatPer100g: 28.0, fibrePer100g: 0.0, sugarPer100g: 1.0, typicalUnitGrams: 30 },

  // Poultry, Seafood, Eggs & Meat
  'chicken': { caloriesPer100g: 165, proteinPer100g: 31.0, carbsPer100g: 0.0, fatPer100g: 3.6, fibrePer100g: 0.0, sugarPer100g: 0.0, typicalUnitGrams: 250 },
  'mutton': { caloriesPer100g: 258, proteinPer100g: 25.6, carbsPer100g: 0.0, fatPer100g: 16.5, fibrePer100g: 0.0, sugarPer100g: 0.0, typicalUnitGrams: 250 },
  'fish': { caloriesPer100g: 130, proteinPer100g: 22.0, carbsPer100g: 0.0, fatPer100g: 4.5, fibrePer100g: 0.0, sugarPer100g: 0.0, typicalUnitGrams: 200 },
  'prawns': { caloriesPer100g: 99, proteinPer100g: 24.0, carbsPer100g: 0.2, fatPer100g: 0.3, fibrePer100g: 0.0, sugarPer100g: 0.0, typicalUnitGrams: 150 },
  'egg': { caloriesPer100g: 143, proteinPer100g: 12.6, carbsPer100g: 0.8, fatPer100g: 9.5, fibrePer100g: 0.0, sugarPer100g: 0.4, typicalUnitGrams: 50 },
  'eggs': { caloriesPer100g: 143, proteinPer100g: 12.6, carbsPer100g: 0.8, fatPer100g: 9.5, fibrePer100g: 0.0, sugarPer100g: 0.4, typicalUnitGrams: 50 },

  // Vegetables
  'onion': { caloriesPer100g: 40, proteinPer100g: 1.1, carbsPer100g: 9.3, fatPer100g: 0.1, fibrePer100g: 1.7, sugarPer100g: 4.2, typicalUnitGrams: 110 },
  'onions': { caloriesPer100g: 40, proteinPer100g: 1.1, carbsPer100g: 9.3, fatPer100g: 0.1, fibrePer100g: 1.7, sugarPer100g: 4.2, typicalUnitGrams: 110 },
  'tomato': { caloriesPer100g: 18, proteinPer100g: 0.9, carbsPer100g: 3.9, fatPer100g: 0.2, fibrePer100g: 1.2, sugarPer100g: 2.6, typicalUnitGrams: 90 },
  'tomatoes': { caloriesPer100g: 18, proteinPer100g: 0.9, carbsPer100g: 3.9, fatPer100g: 0.2, fibrePer100g: 1.2, sugarPer100g: 2.6, typicalUnitGrams: 90 },
  'potato': { caloriesPer100g: 77, proteinPer100g: 2.0, carbsPer100g: 17.5, fatPer100g: 0.1, fibrePer100g: 2.2, sugarPer100g: 0.8, typicalUnitGrams: 150 },
  'potatoes': { caloriesPer100g: 77, proteinPer100g: 2.0, carbsPer100g: 17.5, fatPer100g: 0.1, fibrePer100g: 2.2, sugarPer100g: 0.8, typicalUnitGrams: 150 },
  'garlic': { caloriesPer100g: 149, proteinPer100g: 6.4, carbsPer100g: 33.0, fatPer100g: 0.5, fibrePer100g: 2.1, sugarPer100g: 1.0, typicalUnitGrams: 15 },
  'ginger': { caloriesPer100g: 80, proteinPer100g: 1.8, carbsPer100g: 17.8, fatPer100g: 0.7, fibrePer100g: 2.0, sugarPer100g: 1.7, typicalUnitGrams: 15 },
  'green chillies': { caloriesPer100g: 40, proteinPer100g: 2.0, carbsPer100g: 8.8, fatPer100g: 0.2, fibrePer100g: 1.5, sugarPer100g: 4.5, typicalUnitGrams: 10 },
  'green chilies': { caloriesPer100g: 40, proteinPer100g: 2.0, carbsPer100g: 8.8, fatPer100g: 0.2, fibrePer100g: 1.5, sugarPer100g: 4.5, typicalUnitGrams: 10 },
  'capsicum': { caloriesPer100g: 20, proteinPer100g: 0.9, carbsPer100g: 4.6, fatPer100g: 0.2, fibrePer100g: 1.7, sugarPer100g: 2.4, typicalUnitGrams: 120 },
  'bell pepper': { caloriesPer100g: 20, proteinPer100g: 0.9, carbsPer100g: 4.6, fatPer100g: 0.2, fibrePer100g: 1.7, sugarPer100g: 2.4, typicalUnitGrams: 120 },
  'spinach': { caloriesPer100g: 23, proteinPer100g: 2.9, carbsPer100g: 3.6, fatPer100g: 0.4, fibrePer100g: 2.2, sugarPer100g: 0.4, typicalUnitGrams: 100 },
  'palak': { caloriesPer100g: 23, proteinPer100g: 2.9, carbsPer100g: 3.6, fatPer100g: 0.4, fibrePer100g: 2.2, sugarPer100g: 0.4, typicalUnitGrams: 100 },
  'cauliflower': { caloriesPer100g: 25, proteinPer100g: 1.9, carbsPer100g: 5.0, fatPer100g: 0.3, fibrePer100g: 2.0, sugarPer100g: 1.9, typicalUnitGrams: 200 },
  'carrot': { caloriesPer100g: 41, proteinPer100g: 0.9, carbsPer100g: 9.6, fatPer100g: 0.2, fibrePer100g: 2.8, sugarPer100g: 4.7, typicalUnitGrams: 80 },
  'carrots': { caloriesPer100g: 41, proteinPer100g: 0.9, carbsPer100g: 9.6, fatPer100g: 0.2, fibrePer100g: 2.8, sugarPer100g: 4.7, typicalUnitGrams: 80 },
  'coriander': { caloriesPer100g: 23, proteinPer100g: 2.1, carbsPer100g: 3.7, fatPer100g: 0.5, fibrePer100g: 2.8, sugarPer100g: 0.9, typicalUnitGrams: 20 },
  'mint': { caloriesPer100g: 44, proteinPer100g: 3.3, carbsPer100g: 8.4, fatPer100g: 0.7, fibrePer100g: 6.8, sugarPer100g: 0.0, typicalUnitGrams: 20 },
  'curry leaves': { caloriesPer100g: 108, proteinPer100g: 6.1, carbsPer100g: 18.7, fatPer100g: 1.0, fibrePer100g: 6.4, sugarPer100g: 0.0, typicalUnitGrams: 10 },
  'coconut': { caloriesPer100g: 354, proteinPer100g: 3.3, carbsPer100g: 15.2, fatPer100g: 33.5, fibrePer100g: 9.0, sugarPer100g: 6.2, typicalUnitGrams: 50 },

  // Cooking Oils & Condiments
  'oil': { caloriesPer100g: 884, proteinPer100g: 0.0, carbsPer100g: 0.0, fatPer100g: 100.0, fibrePer100g: 0.0, sugarPer100g: 0.0, typicalUnitGrams: 14 },
  'cooking oil': { caloriesPer100g: 884, proteinPer100g: 0.0, carbsPer100g: 0.0, fatPer100g: 100.0, fibrePer100g: 0.0, sugarPer100g: 0.0, typicalUnitGrams: 14 },
  'mustard oil': { caloriesPer100g: 884, proteinPer100g: 0.0, carbsPer100g: 0.0, fatPer100g: 100.0, fibrePer100g: 0.0, sugarPer100g: 0.0, typicalUnitGrams: 14 },
  'sugar': { caloriesPer100g: 387, proteinPer100g: 0.0, carbsPer100g: 100.0, fatPer100g: 0.0, fibrePer100g: 0.0, sugarPer100g: 100.0, typicalUnitGrams: 15 },
  'jaggery': { caloriesPer100g: 383, proteinPer100g: 0.4, carbsPer100g: 98.0, fatPer100g: 0.1, fibrePer100g: 0.0, sugarPer100g: 85.0, typicalUnitGrams: 20 },
  'salt': { caloriesPer100g: 0, proteinPer100g: 0.0, carbsPer100g: 0.0, fatPer100g: 0.0, fibrePer100g: 0.0, sugarPer100g: 0.0, typicalUnitGrams: 5 }
};

// Parse ingredient quantity string into estimated grams
export function estimateIngredientGrams(quantityStr: string, ingredientName: string): number {
  if (!quantityStr) return 100;
  const qLower = quantityStr.toLowerCase().trim();
  const nameLower = ingredientName.toLowerCase().trim();

  // Find base food match in database
  let matchDef: IngredientNutrientDef | undefined = INGREDIENT_NUTRITION_DB[nameLower];
  if (!matchDef) {
    const key = Object.keys(INGREDIENT_NUTRITION_DB).find((k) => nameLower.includes(k) || k.includes(nameLower));
    if (key) matchDef = INGREDIENT_NUTRITION_DB[key];
  }

  // Extract numeric value
  let num = 1;
  const numMatch = qLower.match(/(\d+(?:\.\d+)?|\d+\/\d+)/);
  if (numMatch) {
    const raw = numMatch[1];
    if (raw.includes('/')) {
      const [n, d] = raw.split('/');
      num = parseFloat(n) / (parseFloat(d) || 1);
    } else {
      num = parseFloat(raw);
    }
  }

  // Unit multipliers
  if (qLower.includes('kg') || qLower.includes('kilogram')) {
    return num * 1000;
  }
  if (qLower.includes('gm') || qLower.includes('gram') || qLower.includes('g ') || qLower.endsWith('g')) {
    return num;
  }
  if (qLower.includes('cup')) {
    return num * (matchDef?.typicalUnitGrams || 160);
  }
  if (qLower.includes('tbsp') || qLower.includes('tablespoon')) {
    return num * 15;
  }
  if (qLower.includes('tsp') || qLower.includes('teaspoon')) {
    return num * 5;
  }
  if (qLower.includes('pinch')) {
    return num * 1;
  }
  if (qLower.includes('ml') || qLower.includes('milliliter')) {
    return num;
  }
  if (qLower.includes('l ') || qLower.includes('liter') || qLower.includes('litre')) {
    return num * 1000;
  }
  if (qLower.includes('piece') || qLower.includes('pc') || qLower.includes('clove') || qLower.includes('egg') || qLower.includes('onion') || qLower.includes('tomato')) {
    return num * (matchDef?.typicalUnitGrams || 80);
  }

  // Default fallback
  return (matchDef?.typicalUnitGrams || 100) * num;
}

// Calculate comprehensive nutrition estimate for a recipe
export function calculateRecipeNutrition(
  recipe: Partial<Recipe>,
  requestedServings?: number
): NutritionAnalysis {
  const servings = Math.max(1, requestedServings || recipe.servings || 2);
  const baseServings = Math.max(1, recipe.servings || 2);
  const scalingRatio = servings / baseServings;

  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;
  let totalFibre = 0;
  let totalSugar = 0;

  const ingredients = recipe.ingredients || [];
  const assumptions: string[] = [
    'Nutritional estimates are calculated based on raw ingredient equivalents using standard culinary composition tables.',
    'Cooking method oil absorption is approximated based on customary Indian pan-saute or simmer styles.',
    'Estimates are intended for dietary awareness and meal planning, not medical prescriptions.'
  ];

  if (ingredients.length === 0) {
    // Sensible base estimate based on cuisine & meal type
    const isHeavy = recipe.name?.toLowerCase().includes('biryani') || recipe.dietaryType === 'non-veg';
    totalCalories = isHeavy ? 580 * servings : 380 * servings;
    totalProtein = isHeavy ? 28 * servings : 14 * servings;
    totalCarbs = isHeavy ? 65 * servings : 52 * servings;
    totalFat = isHeavy ? 18 * servings : 12 * servings;
    totalFibre = 6 * servings;
    totalSugar = 4 * servings;
    assumptions.push('Default staple baseline applied because specific ingredient weights were unspecified.');
  } else {
    for (const ing of ingredients) {
      const name = ing.name.toLowerCase().trim();
      const grams = estimateIngredientGrams(ing.quantity || '100g', name) * scalingRatio;

      // Find best match in database
      let def: IngredientNutrientDef | undefined = INGREDIENT_NUTRITION_DB[name];
      if (!def) {
        const key = Object.keys(INGREDIENT_NUTRITION_DB).find((k) => name.includes(k) || k.includes(name));
        if (key) def = INGREDIENT_NUTRITION_DB[key];
      }

      if (def) {
        const factor = grams / 100;
        totalCalories += def.caloriesPer100g * factor;
        totalProtein += def.proteinPer100g * factor;
        totalCarbs += def.carbsPer100g * factor;
        totalFat += def.fatPer100g * factor;
        totalFibre += def.fibrePer100g * factor;
        totalSugar += def.sugarPer100g * factor;
      } else {
        // Fallback for spices / aromatics
        totalCalories += grams * 0.5;
        totalCarbs += grams * 0.1;
        totalFibre += grams * 0.05;
      }
    }
  }

  // Ensure reasonable minimums and clamp
  totalCalories = Math.max(150 * servings, Math.round(totalCalories));
  totalProtein = Math.max(4 * servings, Math.round(totalProtein * 10) / 10);
  totalCarbs = Math.max(15 * servings, Math.round(totalCarbs * 10) / 10);
  totalFat = Math.max(3 * servings, Math.round(totalFat * 10) / 10);
  totalFibre = Math.max(2 * servings, Math.round(totalFibre * 10) / 10);
  totalSugar = Math.max(1 * servings, Math.round(totalSugar * 10) / 10);

  const perServing: MacroNutrition = {
    calories: Math.round(totalCalories / servings),
    protein: Math.round((totalProtein / servings) * 10) / 10,
    carbs: Math.round((totalCarbs / servings) * 10) / 10,
    fat: Math.round((totalFat / servings) * 10) / 10,
    fibre: Math.round((totalFibre / servings) * 10) / 10,
    sugar: Math.round((totalSugar / servings) * 10) / 10
  };

  const total: MacroNutrition = {
    calories: totalCalories,
    protein: Math.round(totalProtein * 10) / 10,
    carbs: Math.round(totalCarbs * 10) / 10,
    fat: Math.round(totalFat * 10) / 10,
    fibre: Math.round(totalFibre * 10) / 10,
    sugar: Math.round(totalSugar * 10) / 10
  };

  // Macro Calorie Distribution
  const proteinCals = perServing.protein * 4;
  const carbsCals = perServing.carbs * 4;
  const fatCals = perServing.fat * 9;
  const totalMacroCals = Math.max(1, proteinCals + carbsCals + fatCals);

  const calorieBreakdown = {
    proteinPercent: Math.round((proteinCals / totalMacroCals) * 100),
    carbsPercent: Math.round((carbsCals / totalMacroCals) * 100),
    fatPercent: Math.round((fatCals / totalMacroCals) * 100)
  };

  // Health Score (1-100) based on balanced macros and dietary fibre
  let healthScore = 70;
  if (perServing.fibre >= 6) healthScore += 10;
  if (perServing.protein >= 15) healthScore += 10;
  if (perServing.sugar <= 5) healthScore += 5;
  if (perServing.fat > 25) healthScore -= 10;
  if (calorieBreakdown.proteinPercent >= 18) healthScore += 5;
  healthScore = Math.min(95, Math.max(50, healthScore));

  // Healthier alternatives based on recipe content
  const healthierAlternatives: HealthierAlternative[] = generateHealthierSwaps(recipe);

  return {
    recipeId: recipe.id || 'recipe-custom',
    recipeName: recipe.name || 'Custom Recipe',
    servings,
    perServing,
    total,
    healthScore,
    calorieBreakdown,
    healthierAlternatives,
    assumptions
  };
}

// Generate intelligent, practical ingredient substitutions
export function generateHealthierSwaps(recipe: Partial<Recipe>): HealthierAlternative[] {
  const swaps: HealthierAlternative[] = [];
  const text = `${recipe.name || ''} ${(recipe.ingredients || []).map((i) => i.name).join(' ')}`.toLowerCase();

  if (text.includes('white rice') || text.includes('rice') || text.includes('basmati')) {
    swaps.push({
      originalIngredient: 'Polished White Rice',
      alternativeIngredient: 'Brown Rice or Foxtail Millet (Kangni)',
      benefit: 'Lowers glycemic spike, adds 4.2g dietary fibre per cup, and prolongs satiety.',
      calorieImpact: '-40 kcal per serving'
    });
  }

  if (text.includes('ghee') || text.includes('butter') || text.includes('refined oil') || text.includes('oil')) {
    swaps.push({
      originalIngredient: 'Deep frying / Excess Cooking Oil',
      alternativeIngredient: 'Cold-Pressed Mustard Oil / Pan-Roasting with Lid',
      benefit: 'Reduces saturated fats, enhances Omega-3 fatty acid profile, and cuts excess lipids.',
      calorieImpact: '-110 kcal per serving'
    });
  }

  if (text.includes('cream') || text.includes('malai')) {
    swaps.push({
      originalIngredient: 'Heavy Dairy Cream (Malai)',
      alternativeIngredient: 'Hung Greek Curd (Dahi) or Cashew-Oat Puree',
      benefit: 'Keeps velvety texture with 65% less saturated fat and 3x higher protein density.',
      calorieImpact: '-95 kcal per serving'
    });
  }

  if (text.includes('sugar') || text.includes('jaggery')) {
    swaps.push({
      originalIngredient: 'Refined White Sugar',
      alternativeIngredient: 'Organic Date Paste or Monk Fruit / Stevia',
      benefit: 'Delivers natural trace minerals without causing sharp blood sugar surges.',
      calorieImpact: '-55 kcal per serving'
    });
  }

  if (text.includes('paneer') || text.includes('cottage cheese')) {
    swaps.push({
      originalIngredient: 'Full-Fat Malai Paneer',
      alternativeIngredient: 'Low-Fat Cow Milk Paneer or Organic Soya Tofu',
      benefit: 'Maintains firm texture while boosting protein-to-fat ratio by 40%.',
      calorieImpact: '-70 kcal per serving'
    });
  }

  if (text.includes('potato') || text.includes('potatoes') || text.includes('aloo')) {
    swaps.push({
      originalIngredient: 'Starchy Potatoes (Aloo)',
      alternativeIngredient: 'Sweet Potato (Shakarkandi) or Steamed Cauliflower Florets',
      benefit: 'Provides rich beta-carotene, lower glycemic load, and higher prebiotic fibre.',
      calorieImpact: '-45 kcal per serving'
    });
  }

  // Ensure at least 2 relevant recommendations
  if (swaps.length === 0) {
    swaps.push(
      {
        originalIngredient: 'Standard Cooking Oil (2 tbsp)',
        alternativeIngredient: 'Cold-Pressed Groundnut Oil with Silicon Brush',
        benefit: 'Reduces surface oil absorption without sacrificing traditional aroma and temper.',
        calorieImpact: '-60 kcal per serving'
      },
      {
        originalIngredient: 'Refined Salt',
        alternativeIngredient: 'Sendha Namak (Rock Salt) + Fresh Lemon Juice',
        benefit: 'Provides essential electrolyte trace minerals with lower sodium retention.',
        calorieImpact: '0 kcal'
      }
    );
  }

  return swaps.slice(0, 3);
}

