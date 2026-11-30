import { Recipe, WeeklyMealPlan, DayPlan, MealSlot, SupportedLanguage } from './types.js';
import { INDIAN_CATALOGUE_RECIPES } from './catalogueData.js';
import { calculateRecipeNutrition } from './nutritionEngine.js';

const DAYS_OF_WEEK: Array<{ day: DayPlan['day']; dayShort: DayPlan['dayShort'] }> = [
  { day: 'Monday', dayShort: 'Mon' },
  { day: 'Tuesday', dayShort: 'Tue' },
  { day: 'Wednesday', dayShort: 'Wed' },
  { day: 'Thursday', dayShort: 'Thu' },
  { day: 'Friday', dayShort: 'Fri' },
  { day: 'Saturday', dayShort: 'Sat' },
  { day: 'Sunday', dayShort: 'Sun' }
];

// Realistic base costs for typical Indian meals in ₹
export function estimateMealCost(recipe: Recipe): number {
  const isNonVeg = recipe.dietaryType === 'non-veg';
  const isSpecial = recipe.name.toLowerCase().includes('biryani') || recipe.name.toLowerCase().includes('paneer');

  if (recipe.mealType === 'snack') {
    return isNonVeg ? 80 : 45;
  }
  if (recipe.mealType === 'breakfast') {
    return isNonVeg ? 90 : 55;
  }
  // Lunch or Dinner
  if (isNonVeg) {
    return isSpecial ? 180 : 140;
  }
  return isSpecial ? 110 : 85;
}

export interface MealPlanGenerationOptions {
  dietaryPreference?: 'veg' | 'non-veg' | 'mixed';
  dailyBudget?: number; // e.g. 500
  exclusions?: string[]; // e.g. ['peanuts', 'gluten']
  language?: SupportedLanguage;
  servings?: number;
}

export function generateLocalMealPlan(options: MealPlanGenerationOptions = {}): WeeklyMealPlan {
  const preference = options.dietaryPreference || 'mixed';
  const targetDailyBudget = Math.max(200, options.dailyBudget || 500);
  const exclusions = (options.exclusions || []).map((e) => e.toLowerCase().trim()).filter(Boolean);
  const servings = options.servings || 2;

  // Filter pool based on diet and exclusions
  let eligiblePool = INDIAN_CATALOGUE_RECIPES.filter((r) => {
    // Diet preference filter
    if (preference === 'veg' && r.dietaryType !== 'veg') {
      return false;
    }
    if (preference === 'non-veg' && r.dietaryType !== 'non-veg') {
      // Allow some veg sides, but prefer non-veg
    }

    // Exclusions filter (check recipe ingredients and title)
    if (exclusions.length > 0) {
      const allText = `${r.name} ${r.ingredients.map((i) => i.name).join(' ')}`.toLowerCase();
      const hasExcluded = exclusions.some((ex) => allText.includes(ex));
      if (hasExcluded) return false;
    }

    return true;
  });

  if (eligiblePool.length === 0) {
    eligiblePool = INDIAN_CATALOGUE_RECIPES;
  }

  // Segment by meal type
  const breakfasts = eligiblePool.filter((r) => r.mealType === 'breakfast' || r.category === 'Breakfast & Tiffin');
  const lunches = eligiblePool.filter((r) => r.mealType === 'lunch' || r.category === 'Curry & Dal' || r.category === 'Rice & Biryani');
  const dinners = eligiblePool.filter((r) => r.mealType === 'dinner' || r.category === 'Curry & Dal' || r.category === 'Rice & Biryani' || r.category === 'Bread & Roti');
  const snacks = eligiblePool.filter((r) => r.mealType === 'snack' || r.category === 'Snacks & Street Food' || r.category === 'Sweets & Desserts');

  const fallbackList = eligiblePool;

  const getSlotRecipe = (pool: Recipe[], usedIds: Set<string>, index: number): Recipe => {
    const available = pool.filter((r) => !usedIds.has(r.id));
    const candidate = available.length > 0 ? available[index % available.length] : pool[index % pool.length] || fallbackList[index % fallbackList.length];
    usedIds.add(candidate.id);
    return candidate;
  };

  const usedRecipeIds = new Set<string>();
  const days: DayPlan[] = [];
  let totalWeeklyCost = 0;
  let totalWeeklyCalories = 0;
  let totalWeeklyProtein = 0;

  DAYS_OF_WEEK.forEach(({ day, dayShort }, dayIdx) => {
    // Select 4 meals for the day
    const bRecipe = getSlotRecipe(breakfasts.length > 0 ? breakfasts : fallbackList, usedRecipeIds, dayIdx);
    const lRecipe = getSlotRecipe(lunches.length > 0 ? lunches : fallbackList, usedRecipeIds, dayIdx);
    const sRecipe = getSlotRecipe(snacks.length > 0 ? snacks : fallbackList, usedRecipeIds, dayIdx);
    const dRecipe = getSlotRecipe(dinners.length > 0 ? dinners : fallbackList, usedRecipeIds, dayIdx + 2);

    const bNutrition = calculateRecipeNutrition(bRecipe, servings);
    const lNutrition = calculateRecipeNutrition(lRecipe, servings);
    const sNutrition = calculateRecipeNutrition(sRecipe, servings);
    const dNutrition = calculateRecipeNutrition(dRecipe, servings);

    const bCost = estimateMealCost(bRecipe);
    const lCost = estimateMealCost(lRecipe);
    const sCost = estimateMealCost(sRecipe);
    const dCost = estimateMealCost(dRecipe);

    const meals: MealSlot[] = [
      {
        slot: 'breakfast',
        recipe: bRecipe,
        estimatedCalories: bNutrition.perServing.calories,
        estimatedProtein: bNutrition.perServing.protein,
        estimatedCost: bCost
      },
      {
        slot: 'lunch',
        recipe: lRecipe,
        estimatedCalories: lNutrition.perServing.calories,
        estimatedProtein: lNutrition.perServing.protein,
        estimatedCost: lCost
      },
      {
        slot: 'snack',
        recipe: sRecipe,
        estimatedCalories: sNutrition.perServing.calories,
        estimatedProtein: sNutrition.perServing.protein,
        estimatedCost: sCost
      },
      {
        slot: 'dinner',
        recipe: dRecipe,
        estimatedCalories: dNutrition.perServing.calories,
        estimatedProtein: dNutrition.perServing.protein,
        estimatedCost: dCost
      }
    ];

    const dayCalories = meals.reduce((acc, m) => acc + m.estimatedCalories, 0);
    const dayProtein = Math.round(meals.reduce((acc, m) => acc + m.estimatedProtein, 0) * 10) / 10;
    const dayCost = meals.reduce((acc, m) => acc + m.estimatedCost, 0);

    totalWeeklyCost += dayCost;
    totalWeeklyCalories += dayCalories;
    totalWeeklyProtein += dayProtein;

    days.push({
      day,
      dayShort,
      meals,
      dailyCalories: dayCalories,
      dailyProtein: dayProtein,
      dailyCost: dayCost
    });
  });

  return {
    id: `mealplan-${Date.now()}`,
    createdAt: new Date().toISOString(),
    dietaryPreference: preference,
    dailyBudget: targetDailyBudget,
    exclusions,
    days,
    weeklyTotalCost: totalWeeklyCost,
    averageDailyCalories: Math.round(totalWeeklyCalories / 7),
    averageDailyProtein: Math.round((totalWeeklyProtein / 7) * 10) / 10,
    isDemo: false
  };
}

// Find alternative recipes for replacing an individual meal
export function findAlternativeMeals(
  currentRecipeId: string,
  slot: MealSlot['slot'],
  dietaryPreference: 'veg' | 'non-veg' | 'mixed' = 'mixed',
  exclusions: string[] = []
): Recipe[] {
  const normExclusions = exclusions.map((e) => e.toLowerCase().trim()).filter(Boolean);

  return INDIAN_CATALOGUE_RECIPES.filter((r) => {
    if (r.id === currentRecipeId) return false;
    if (dietaryPreference === 'veg' && r.dietaryType !== 'veg') return false;
    if (dietaryPreference === 'non-veg' && r.dietaryType !== 'non-veg') return false;

    if (slot === 'breakfast' && r.mealType !== 'breakfast' && r.category !== 'Breakfast & Tiffin') return false;
    if (slot === 'snack' && r.mealType !== 'snack' && r.category !== 'Snacks & Street Food' && r.category !== 'Sweets & Desserts') return false;

    if (normExclusions.length > 0) {
      const allText = `${r.name} ${r.ingredients.map((i) => i.name).join(' ')}`.toLowerCase();
      if (normExclusions.some((ex) => allText.includes(ex))) return false;
    }

    return true;
  }).slice(0, 6);
}

