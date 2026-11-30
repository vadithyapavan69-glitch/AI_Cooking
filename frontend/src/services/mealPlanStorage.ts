import { WeeklyMealPlan, DayPlan, MealSlot, Recipe } from '../types/recipe.js';
import { INDIAN_CATALOGUE_RECIPES } from '../data/indianCatalogue.js';
import { estimateRecipeNutrition } from './nutritionService.js';

const MEAL_PLAN_STORAGE_KEY = 'aimantra_weekly_meal_plan';

const DAYS_META: Array<{ day: DayPlan['day']; dayShort: DayPlan['dayShort'] }> = [
  { day: 'Monday', dayShort: 'Mon' },
  { day: 'Tuesday', dayShort: 'Tue' },
  { day: 'Wednesday', dayShort: 'Wed' },
  { day: 'Thursday', dayShort: 'Thu' },
  { day: 'Friday', dayShort: 'Fri' },
  { day: 'Saturday', dayShort: 'Sat' },
  { day: 'Sunday', dayShort: 'Sun' }
];

export function estimateMealCostClient(recipe: Recipe): number {
  const isNonVeg = recipe.dietaryType === 'non-veg';
  const isSpecial = recipe.name.toLowerCase().includes('biryani') || recipe.name.toLowerCase().includes('paneer');

  if (recipe.mealType === 'snack') return isNonVeg ? 80 : 45;
  if (recipe.mealType === 'breakfast') return isNonVeg ? 90 : 55;
  if (isNonVeg) return isSpecial ? 180 : 140;
  return isSpecial ? 110 : 85;
}

export function buildLocalWeeklyMealPlan(options: {
  dietaryPreference?: 'veg' | 'non-veg' | 'mixed';
  dailyBudget?: number;
  exclusions?: string[];
  servings?: number;
} = {}): WeeklyMealPlan {
  const pref = options.dietaryPreference || 'mixed';
  const targetBudget = Math.max(200, options.dailyBudget || 500);
  const exclusions = (options.exclusions || []).map((e) => e.toLowerCase().trim()).filter(Boolean);
  const servings = options.servings || 2;

  let pool = INDIAN_CATALOGUE_RECIPES.filter((r) => {
    if (pref === 'veg' && r.dietaryType !== 'veg') return false;
    if (exclusions.length > 0) {
      const allText = `${r.name} ${r.ingredients.map((i) => i.name).join(' ')}`.toLowerCase();
      if (exclusions.some((ex) => allText.includes(ex))) return false;
    }
    return true;
  });

  if (pool.length === 0) pool = INDIAN_CATALOGUE_RECIPES;

  const breakfasts = pool.filter((r) => r.mealType === 'breakfast' || r.category === 'Breakfast & Tiffin');
  const lunches = pool.filter((r) => r.mealType === 'lunch' || r.category === 'Curry & Dal' || r.category === 'Rice & Biryani');
  const dinners = pool.filter((r) => r.mealType === 'dinner' || r.category === 'Curry & Dal' || r.category === 'Rice & Biryani' || r.category === 'Bread & Roti');
  const snacks = pool.filter((r) => r.mealType === 'snack' || r.category === 'Snacks & Street Food' || r.category === 'Sweets & Desserts');

  const used = new Set<string>();
  const pick = (list: Recipe[], offset: number): Recipe => {
    const listAvailable = list.filter((r) => !used.has(r.id));
    const cand = listAvailable.length > 0 ? listAvailable[offset % listAvailable.length] : list[offset % list.length] || pool[offset % pool.length];
    used.add(cand.id);
    return cand;
  };

  const days: DayPlan[] = [];
  let totalCost = 0;
  let totalCals = 0;
  let totalProtein = 0;

  DAYS_META.forEach(({ day, dayShort }, idx) => {
    const bRec = pick(breakfasts.length > 0 ? breakfasts : pool, idx);
    const lRec = pick(lunches.length > 0 ? lunches : pool, idx + 1);
    const sRec = pick(snacks.length > 0 ? snacks : pool, idx + 2);
    const dRec = pick(dinners.length > 0 ? dinners : pool, idx + 3);

    const bNut = estimateRecipeNutrition(bRec, servings);
    const lNut = estimateRecipeNutrition(lRec, servings);
    const sNut = estimateRecipeNutrition(sRec, servings);
    const dNut = estimateRecipeNutrition(dRec, servings);

    const bCost = estimateMealCostClient(bRec);
    const lCost = estimateMealCostClient(lRec);
    const sCost = estimateMealCostClient(sRec);
    const dCost = estimateMealCostClient(dRec);

    const meals: MealSlot[] = [
      {
        slot: 'breakfast',
        recipe: bRec,
        estimatedCalories: bNut.perServing.calories,
        estimatedProtein: bNut.perServing.protein,
        estimatedCost: bCost
      },
      {
        slot: 'lunch',
        recipe: lRec,
        estimatedCalories: lNut.perServing.calories,
        estimatedProtein: lNut.perServing.protein,
        estimatedCost: lCost
      },
      {
        slot: 'snack',
        recipe: sRec,
        estimatedCalories: sNut.perServing.calories,
        estimatedProtein: sNut.perServing.protein,
        estimatedCost: sCost
      },
      {
        slot: 'dinner',
        recipe: dRec,
        estimatedCalories: dNut.perServing.calories,
        estimatedProtein: dNut.perServing.protein,
        estimatedCost: dCost
      }
    ];

    const dCals = meals.reduce((sum, m) => sum + m.estimatedCalories, 0);
    const dProt = Math.round(meals.reduce((sum, m) => sum + m.estimatedProtein, 0) * 10) / 10;
    const dCos = meals.reduce((sum, m) => sum + m.estimatedCost, 0);

    totalCost += dCos;
    totalCals += dCals;
    totalProtein += dProt;

    days.push({
      day,
      dayShort,
      meals,
      dailyCalories: dCals,
      dailyProtein: dProt,
      dailyCost: dCos
    });
  });

  return {
    id: `mealplan-${Date.now()}`,
    createdAt: new Date().toISOString(),
    dietaryPreference: pref,
    dailyBudget: targetBudget,
    exclusions,
    days,
    weeklyTotalCost: totalCost,
    averageDailyCalories: Math.round(totalCals / 7),
    averageDailyProtein: Math.round((totalProtein / 7) * 10) / 10,
    isDemo: false
  };
}

export function getSavedMealPlan(): WeeklyMealPlan {
  try {
    const raw = localStorage.getItem(MEAL_PLAN_STORAGE_KEY);
    if (!raw) {
      const initial = buildLocalWeeklyMealPlan();
      saveMealPlan(initial);
      return initial;
    }
    const parsed = JSON.parse(raw);
    return parsed?.days ? parsed : buildLocalWeeklyMealPlan();
  } catch (err) {
    console.warn('[MealPlanStorage] Error loading meal plan:', err);
    return buildLocalWeeklyMealPlan();
  }
}

export function saveMealPlan(plan: WeeklyMealPlan): void {
  try {
    localStorage.setItem(MEAL_PLAN_STORAGE_KEY, JSON.stringify(plan));
  } catch (err) {
    console.error('[MealPlanStorage] Error saving meal plan:', err);
  }
}

// Replace an individual meal slot in the weekly plan
export function replaceMealInPlan(
  plan: WeeklyMealPlan,
  dayName: DayPlan['day'],
  slotType: MealSlot['slot'],
  newRecipe: Recipe,
  servings: number = 2
): WeeklyMealPlan {
  const nutrition = estimateRecipeNutrition(newRecipe, servings);
  const cost = estimateMealCostClient(newRecipe);

  const updatedDays = plan.days.map((d) => {
    if (d.day !== dayName) return d;

    const updatedMeals = d.meals.map((m) => {
      if (m.slot !== slotType) return m;
      return {
        slot: slotType,
        recipe: newRecipe,
        estimatedCalories: nutrition.perServing.calories,
        estimatedProtein: nutrition.perServing.protein,
        estimatedCost: cost
      };
    });

    const dayCalories = updatedMeals.reduce((acc, m) => acc + m.estimatedCalories, 0);
    const dayProtein = Math.round(updatedMeals.reduce((acc, m) => acc + m.estimatedProtein, 0) * 10) / 10;
    const dayCost = updatedMeals.reduce((acc, m) => acc + m.estimatedCost, 0);

    return {
      ...d,
      meals: updatedMeals,
      dailyCalories: dayCalories,
      dailyProtein: dayProtein,
      dailyCost: dayCost
    };
  });

  const weeklyCost = updatedDays.reduce((acc, d) => acc + d.dailyCost, 0);
  const weeklyCals = updatedDays.reduce((acc, d) => acc + d.dailyCalories, 0);
  const weeklyProt = updatedDays.reduce((acc, d) => acc + d.dailyProtein, 0);

  const updatedPlan: WeeklyMealPlan = {
    ...plan,
    days: updatedDays,
    weeklyTotalCost: weeklyCost,
    averageDailyCalories: Math.round(weeklyCals / 7),
    averageDailyProtein: Math.round((weeklyProt / 7) * 10) / 10
  };

  saveMealPlan(updatedPlan);
  return updatedPlan;
}

// Regenerate single day's meals
export function regenerateDayInPlan(
  plan: WeeklyMealPlan,
  dayName: DayPlan['day']
): WeeklyMealPlan {
  const freshPlan = buildLocalWeeklyMealPlan({
    dietaryPreference: plan.dietaryPreference,
    dailyBudget: plan.dailyBudget,
    exclusions: plan.exclusions
  });

  const matchingDay = freshPlan.days.find((d) => d.day === dayName);
  if (!matchingDay) return plan;

  const updatedDays = plan.days.map((d) => (d.day === dayName ? matchingDay : d));

  const weeklyCost = updatedDays.reduce((acc, d) => acc + d.dailyCost, 0);
  const weeklyCals = updatedDays.reduce((acc, d) => acc + d.dailyCalories, 0);
  const weeklyProt = updatedDays.reduce((acc, d) => acc + d.dailyProtein, 0);

  const updatedPlan: WeeklyMealPlan = {
    ...plan,
    days: updatedDays,
    weeklyTotalCost: weeklyCost,
    averageDailyCalories: Math.round(weeklyCals / 7),
    averageDailyProtein: Math.round((weeklyProt / 7) * 10) / 10
  };

  saveMealPlan(updatedPlan);
  return updatedPlan;
}

