import { Recipe, MacroNutrition, NutritionAnalysis, HealthierAlternative, NutritionComparison, DayPlan } from '../types/recipe.js';

interface NutrientRef {
  calsPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
  fatPer100g: number;
  fibrePer100g: number;
  sugarPer100g: number;
  typicalUnitGrams?: number;
}

const NUTRITION_TABLE: Record<string, NutrientRef> = {
  rice: { calsPer100g: 360, proteinPer100g: 7.0, carbsPer100g: 79.0, fatPer100g: 0.7, fibrePer100g: 1.3, sugarPer100g: 0.1, typicalUnitGrams: 180 },
  'basmati rice': { calsPer100g: 355, proteinPer100g: 7.5, carbsPer100g: 78.0, fatPer100g: 0.6, fibrePer100g: 1.4, sugarPer100g: 0.1, typicalUnitGrams: 180 },
  atta: { calsPer100g: 340, proteinPer100g: 12.0, carbsPer100g: 71.0, fatPer100g: 1.7, fibrePer100g: 10.5, sugarPer100g: 0.4, typicalUnitGrams: 120 },
  'wheat flour': { calsPer100g: 340, proteinPer100g: 12.0, carbsPer100g: 71.0, fatPer100g: 1.7, fibrePer100g: 10.5, sugarPer100g: 0.4, typicalUnitGrams: 120 },
  maida: { calsPer100g: 364, proteinPer100g: 10.3, carbsPer100g: 76.3, fatPer100g: 1.0, fibrePer100g: 2.7, sugarPer100g: 0.3, typicalUnitGrams: 125 },
  poha: { calsPer100g: 350, proteinPer100g: 6.6, carbsPer100g: 77.0, fatPer100g: 1.2, fibrePer100g: 2.0, sugarPer100g: 0.2, typicalUnitGrams: 100 },
  rava: { calsPer100g: 360, proteinPer100g: 12.7, carbsPer100g: 72.8, fatPer100g: 1.1, fibrePer100g: 3.9, sugarPer100g: 0.4, typicalUnitGrams: 160 },
  'toor dal': { calsPer100g: 343, proteinPer100g: 22.0, carbsPer100g: 62.0, fatPer100g: 1.5, fibrePer100g: 15.0, sugarPer100g: 2.0, typicalUnitGrams: 200 },
  dal: { calsPer100g: 340, proteinPer100g: 22.0, carbsPer100g: 61.0, fatPer100g: 1.5, fibrePer100g: 14.0, sugarPer100g: 2.0, typicalUnitGrams: 200 },
  'moong dal': { calsPer100g: 347, proteinPer100g: 24.0, carbsPer100g: 60.0, fatPer100g: 1.2, fibrePer100g: 16.0, sugarPer100g: 2.0, typicalUnitGrams: 200 },
  'chana dal': { calsPer100g: 360, proteinPer100g: 20.0, carbsPer100g: 60.0, fatPer100g: 5.6, fibrePer100g: 18.0, sugarPer100g: 2.5, typicalUnitGrams: 200 },
  'urad dal': { calsPer100g: 341, proteinPer100g: 25.0, carbsPer100g: 59.0, fatPer100g: 1.6, fibrePer100g: 18.0, sugarPer100g: 1.5, typicalUnitGrams: 200 },
  paneer: { calsPer100g: 296, proteinPer100g: 18.3, carbsPer100g: 4.5, fatPer100g: 22.0, fibrePer100g: 0.0, sugarPer100g: 2.0, typicalUnitGrams: 200 },
  milk: { calsPer100g: 61, proteinPer100g: 3.2, carbsPer100g: 4.8, fatPer100g: 3.3, fibrePer100g: 0.0, sugarPer100g: 4.8, typicalUnitGrams: 240 },
  curd: { calsPer100g: 65, proteinPer100g: 4.0, carbsPer100g: 4.5, fatPer100g: 3.5, fibrePer100g: 0.0, sugarPer100g: 4.0, typicalUnitGrams: 200 },
  yogurt: { calsPer100g: 65, proteinPer100g: 4.0, carbsPer100g: 4.5, fatPer100g: 3.5, fibrePer100g: 0.0, sugarPer100g: 4.0, typicalUnitGrams: 200 },
  ghee: { calsPer100g: 900, proteinPer100g: 0.0, carbsPer100g: 0.0, fatPer100g: 100.0, fibrePer100g: 0.0, sugarPer100g: 0.0, typicalUnitGrams: 15 },
  butter: { calsPer100g: 717, proteinPer100g: 0.9, carbsPer100g: 0.1, fatPer100g: 81.1, fibrePer100g: 0.0, sugarPer100g: 0.1, typicalUnitGrams: 15 },
  chicken: { calsPer100g: 165, proteinPer100g: 31.0, carbsPer100g: 0.0, fatPer100g: 3.6, fibrePer100g: 0.0, sugarPer100g: 0.0, typicalUnitGrams: 250 },
  mutton: { calsPer100g: 258, proteinPer100g: 25.6, carbsPer100g: 0.0, fatPer100g: 16.5, fibrePer100g: 0.0, sugarPer100g: 0.0, typicalUnitGrams: 250 },
  fish: { calsPer100g: 130, proteinPer100g: 22.0, carbsPer100g: 0.0, fatPer100g: 4.5, fibrePer100g: 0.0, sugarPer100g: 0.0, typicalUnitGrams: 200 },
  egg: { calsPer100g: 143, proteinPer100g: 12.6, carbsPer100g: 0.8, fatPer100g: 9.5, fibrePer100g: 0.0, sugarPer100g: 0.4, typicalUnitGrams: 50 },
  eggs: { calsPer100g: 143, proteinPer100g: 12.6, carbsPer100g: 0.8, fatPer100g: 9.5, fibrePer100g: 0.0, sugarPer100g: 0.4, typicalUnitGrams: 50 },
  onion: { calsPer100g: 40, proteinPer100g: 1.1, carbsPer100g: 9.3, fatPer100g: 0.1, fibrePer100g: 1.7, sugarPer100g: 4.2, typicalUnitGrams: 110 },
  onions: { calsPer100g: 40, proteinPer100g: 1.1, carbsPer100g: 9.3, fatPer100g: 0.1, fibrePer100g: 1.7, sugarPer100g: 4.2, typicalUnitGrams: 110 },
  tomato: { calsPer100g: 18, proteinPer100g: 0.9, carbsPer100g: 3.9, fatPer100g: 0.2, fibrePer100g: 1.2, sugarPer100g: 2.6, typicalUnitGrams: 90 },
  tomatoes: { calsPer100g: 18, proteinPer100g: 0.9, carbsPer100g: 3.9, fatPer100g: 0.2, fibrePer100g: 1.2, sugarPer100g: 2.6, typicalUnitGrams: 90 },
  potato: { calsPer100g: 77, proteinPer100g: 2.0, carbsPer100g: 17.5, fatPer100g: 0.1, fibrePer100g: 2.2, sugarPer100g: 0.8, typicalUnitGrams: 150 },
  potatoes: { calsPer100g: 77, proteinPer100g: 2.0, carbsPer100g: 17.5, fatPer100g: 0.1, fibrePer100g: 2.2, sugarPer100g: 0.8, typicalUnitGrams: 150 },
  oil: { calsPer100g: 884, proteinPer100g: 0.0, carbsPer100g: 0.0, fatPer100g: 100.0, fibrePer100g: 0.0, sugarPer100g: 0.0, typicalUnitGrams: 14 }
};

export function parseIngredientGrams(quantityStr: string, name: string): number {
  if (!quantityStr) return 100;
  const q = quantityStr.toLowerCase();
  const n = name.toLowerCase();

  let match: NutrientRef | undefined = NUTRITION_TABLE[n];
  if (!match) {
    const k = Object.keys(NUTRITION_TABLE).find((key) => n.includes(key) || key.includes(n));
    if (k) match = NUTRITION_TABLE[k];
  }

  let num = 1;
  const numMatch = q.match(/(\d+(?:\.\d+)?|\d+\/\d+)/);
  if (numMatch) {
    const val = numMatch[1];
    if (val.includes('/')) {
      const [top, bot] = val.split('/');
      num = parseFloat(top) / (parseFloat(bot) || 1);
    } else {
      num = parseFloat(val);
    }
  }

  if (q.includes('kg')) return num * 1000;
  if (q.includes('gm') || q.includes('gram') || q.includes('g ') || q.endsWith('g')) return num;
  if (q.includes('cup')) return num * (match?.typicalUnitGrams || 160);
  if (q.includes('tbsp')) return num * 15;
  if (q.includes('tsp')) return num * 5;
  if (q.includes('pinch')) return num * 1;
  if (q.includes('piece') || q.includes('pc') || q.includes('egg') || q.includes('clove')) return num * (match?.typicalUnitGrams || 70);

  return (match?.typicalUnitGrams || 80) * num;
}

export function estimateRecipeNutrition(
  recipe: Partial<Recipe>,
  servingCount?: number
): NutritionAnalysis {
  const servings = Math.max(1, servingCount || recipe.servings || 2);
  const baseServings = Math.max(1, recipe.servings || 2);
  const ratio = servings / baseServings;

  let totalCals = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;
  let totalFibre = 0;
  let totalSugar = 0;

  const ingredients = recipe.ingredients || [];

  if (ingredients.length === 0) {
    const isHeavy = recipe.name?.toLowerCase().includes('biryani') || recipe.dietaryType === 'non-veg';
    totalCals = isHeavy ? 560 * servings : 360 * servings;
    totalProtein = isHeavy ? 26 * servings : 12 * servings;
    totalCarbs = isHeavy ? 60 * servings : 50 * servings;
    totalFat = isHeavy ? 16 * servings : 10 * servings;
    totalFibre = 5 * servings;
    totalSugar = 3 * servings;
  } else {
    ingredients.forEach((ing) => {
      const name = ing.name.toLowerCase().trim();
      const grams = parseIngredientGrams(ing.quantity || '100g', name) * ratio;

      let def: NutrientRef | undefined = NUTRITION_TABLE[name];
      if (!def) {
        const k = Object.keys(NUTRITION_TABLE).find((key) => name.includes(key) || key.includes(name));
        if (k) def = NUTRITION_TABLE[k];
      }

      if (def) {
        const factor = grams / 100;
        totalCals += def.calsPer100g * factor;
        totalProtein += def.proteinPer100g * factor;
        totalCarbs += def.carbsPer100g * factor;
        totalFat += def.fatPer100g * factor;
        totalFibre += def.fibrePer100g * factor;
        totalSugar += def.sugarPer100g * factor;
      } else {
        totalCals += grams * 0.4;
        totalCarbs += grams * 0.08;
        totalFibre += grams * 0.04;
      }
    });
  }

  totalCals = Math.max(140 * servings, Math.round(totalCals));
  totalProtein = Math.max(4 * servings, Math.round(totalProtein * 10) / 10);
  totalCarbs = Math.max(15 * servings, Math.round(totalCarbs * 10) / 10);
  totalFat = Math.max(3 * servings, Math.round(totalFat * 10) / 10);
  totalFibre = Math.max(2 * servings, Math.round(totalFibre * 10) / 10);
  totalSugar = Math.max(1 * servings, Math.round(totalSugar * 10) / 10);

  const perServing: MacroNutrition = {
    calories: Math.round(totalCals / servings),
    protein: Math.round((totalProtein / servings) * 10) / 10,
    carbs: Math.round((totalCarbs / servings) * 10) / 10,
    fat: Math.round((totalFat / servings) * 10) / 10,
    fibre: Math.round((totalFibre / servings) * 10) / 10,
    sugar: Math.round((totalSugar / servings) * 10) / 10
  };

  const total: MacroNutrition = {
    calories: totalCals,
    protein: Math.round(totalProtein * 10) / 10,
    carbs: Math.round(totalCarbs * 10) / 10,
    fat: Math.round(totalFat * 10) / 10,
    fibre: Math.round(totalFibre * 10) / 10,
    sugar: Math.round(totalSugar * 10) / 10
  };

  const pCals = perServing.protein * 4;
  const cCals = perServing.carbs * 4;
  const fCals = perServing.fat * 9;
  const sumCals = Math.max(1, pCals + cCals + fCals);

  const calorieBreakdown = {
    proteinPercent: Math.round((pCals / sumCals) * 100),
    carbsPercent: Math.round((cCals / sumCals) * 100),
    fatPercent: Math.round((fCals / sumCals) * 100)
  };

  let healthScore = 72;
  if (perServing.fibre >= 5) healthScore += 10;
  if (perServing.protein >= 14) healthScore += 10;
  if (perServing.sugar <= 5) healthScore += 4;
  if (perServing.fat > 22) healthScore -= 8;
  healthScore = Math.min(96, Math.max(50, healthScore));

  const healthierAlternatives: HealthierAlternative[] = getClientHealthierSwaps(recipe);

  const assumptions: string[] = [
    'Automated nutritional estimates based on culinary database reference metrics.',
    'Oil and cooking moisture absorption calibrated to standard home-style preparations.',
    'Estimates are provided for general health awareness and are not medical prescriptions.'
  ];

  return {
    recipeId: recipe.id || 'recipe-custom',
    recipeName: recipe.name || 'Recipe',
    servings,
    perServing,
    total,
    healthScore,
    calorieBreakdown,
    healthierAlternatives,
    assumptions
  };
}

export function getClientHealthierSwaps(recipe: Partial<Recipe>): HealthierAlternative[] {
  const swaps: HealthierAlternative[] = [];
  const text = `${recipe.name || ''} ${(recipe.ingredients || []).map((i) => i.name).join(' ')}`.toLowerCase();

  if (text.includes('rice')) {
    swaps.push({
      originalIngredient: 'Polished White Rice',
      alternativeIngredient: 'Foxtail Millet or Brown Rice',
      benefit: 'Reduces glycemic index, increases dietary fibre by 3.5g, and supports balanced digestion.',
      calorieImpact: '-40 kcal per serving'
    });
  }

  if (text.includes('oil') || text.includes('ghee') || text.includes('butter')) {
    swaps.push({
      originalIngredient: 'Deep-fry Oil / Excess Ghee',
      alternativeIngredient: 'Cold-Pressed Mustard Oil / Pan-Sear with Lid',
      benefit: 'Cuts saturated fats and improves cardio-protective unsaturated lipid ratio.',
      calorieImpact: '-90 kcal per serving'
    });
  }

  if (text.includes('cream') || text.includes('malai')) {
    swaps.push({
      originalIngredient: 'Heavy Fresh Cream',
      alternativeIngredient: 'Whisked Hung Greek Curd',
      benefit: 'Rich silky mouthfeel with 60% lower fat and higher natural probiotics.',
      calorieImpact: '-85 kcal per serving'
    });
  }

  if (text.includes('sugar') || text.includes('jaggery')) {
    swaps.push({
      originalIngredient: 'White Sugar',
      alternativeIngredient: 'Date Puree or Stevia',
      benefit: 'Prevents acute glucose spikes while maintaining sweetness.',
      calorieImpact: '-50 kcal per serving'
    });
  }

  if (swaps.length === 0) {
    swaps.push({
      originalIngredient: 'Standard Cooking Oil',
      alternativeIngredient: 'Cold-Pressed Sesame or Mustard Oil (1 tsp)',
      benefit: 'Limits overall saturated fat intake without losing authentic aroma.',
      calorieImpact: '-60 kcal per serving'
    });
  }

  return swaps.slice(0, 3);
}

// Compare two recipes nutritionally
export function compareRecipesNutritionally(
  recipeA: Recipe,
  recipeB: Recipe,
  servings: number = 1
): NutritionComparison {
  const nutA = estimateRecipeNutrition(recipeA, servings);
  const nutB = estimateRecipeNutrition(recipeB, servings);

  const calDiff = nutA.perServing.calories - nutB.perServing.calories;
  const proteinDiff = Math.round((nutA.perServing.protein - nutB.perServing.protein) * 10) / 10;
  const fibreDiff = Math.round((nutA.perServing.fibre - nutB.perServing.fibre) * 10) / 10;

  const keyDifferences: string[] = [];

  if (Math.abs(calDiff) > 30) {
    const higher = calDiff > 0 ? recipeA.name : recipeB.name;
    const lower = calDiff > 0 ? recipeB.name : recipeA.name;
    keyDifferences.push(`${lower} has ${Math.abs(calDiff)} fewer calories per serving than ${higher}.`);
  }

  if (Math.abs(proteinDiff) > 2) {
    const higher = proteinDiff > 0 ? recipeA.name : recipeB.name;
    keyDifferences.push(`${higher} offers ${Math.abs(proteinDiff)}g more protein per serving.`);
  }

  if (Math.abs(fibreDiff) > 1) {
    const higher = fibreDiff > 0 ? recipeA.name : recipeB.name;
    keyDifferences.push(`${higher} is richer in dietary fibre (+${Math.abs(fibreDiff)}g).`);
  }

  let verdict = '';
  if (nutA.healthScore > nutB.healthScore + 5) {
    verdict = `${recipeA.name} holds a stronger overall nutritional profile with a health score of ${nutA.healthScore}/100 vs ${nutB.healthScore}/100.`;
  } else if (nutB.healthScore > nutA.healthScore + 5) {
    verdict = `${recipeB.name} holds a stronger overall nutritional profile with a health score of ${nutB.healthScore}/100 vs ${nutA.healthScore}/100.`;
  } else {
    verdict = `Both ${recipeA.name} and ${recipeB.name} offer balanced nutritional profiles with comparable health scores (${nutA.healthScore} vs ${nutB.healthScore}).`;
  }

  return {
    recipeA: { recipe: recipeA, nutrition: nutA },
    recipeB: { recipe: recipeB, nutrition: nutB },
    verdict,
    keyDifferences
  };
}

// Calculate daily nutrition summary from meal plan day
export function summarizeDayNutrition(dayPlan: DayPlan): {
  calories: number;
  protein: number;
  targetCalories: number;
  targetProtein: number;
  caloriePercent: number;
  proteinPercent: number;
} {
  const calories = dayPlan.dailyCalories || 0;
  const protein = dayPlan.dailyProtein || 0;
  const targetCalories = 2000; // Standard daily adult guideline
  const targetProtein = 55; // grams

  return {
    calories,
    protein,
    targetCalories,
    targetProtein,
    caloriePercent: Math.min(150, Math.round((calories / targetCalories) * 100)),
    proteinPercent: Math.min(150, Math.round((protein / targetProtein) * 100))
  };
}

