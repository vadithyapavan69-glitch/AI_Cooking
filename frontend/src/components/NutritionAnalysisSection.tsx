import React, { useMemo } from 'react';
import {
  Flame,
  Activity,
  Heart,
  Sparkles,
  Scale,
  ShieldAlert,
  ArrowRight,
  TrendingDown,
  Info
} from 'lucide-react';
import { Recipe, NutritionAnalysis } from '../types/recipe.js';
import { estimateRecipeNutrition } from '../services/nutritionService.js';
import { getSavedMealPlan, estimateMealCostClient } from '../services/mealPlanStorage.js';

interface NutritionAnalysisSectionProps {
  recipe: Recipe;
  servings: number;
  onOpenComparison?: () => void;
}

export const NutritionAnalysisSection: React.FC<NutritionAnalysisSectionProps> = ({
  recipe,
  servings,
  onOpenComparison
}) => {
  // Real-time recalculated nutrition values as serving count changes
  const nutrition: NutritionAnalysis = useMemo(() => {
    return estimateRecipeNutrition(recipe, servings);
  }, [recipe, servings]);

  // Read saved meal plan for daily nutrition context if available
  const dailyMealSummary = useMemo(() => {
    try {
      const plan = getSavedMealPlan();
      if (!plan || !plan.days || plan.days.length === 0) return null;
      const todayPlan = plan.days[0]; // Active day
      return {
        dayName: todayPlan.day,
        totalDayCalories: todayPlan.dailyCalories,
        totalDayProtein: todayPlan.dailyProtein
      };
    } catch {
      return null;
    }
  }, []);

  const { perServing, total, calorieBreakdown, healthierAlternatives, healthScore } = nutrition;

  return (
    <div className="space-y-3.5 p-3.5 rounded-2xl bg-cream-100/70 border border-forest/15 shadow-xs text-xs">
      {/* Header with Health Score Badge & Compare Button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-emerald-700" />
          <span className="font-extrabold text-forest text-xs">
            AI Nutrition & Macro Analyzer
          </span>
        </div>

        <div className="flex items-center gap-2">
          {onOpenComparison && (
            <button
              onClick={onOpenComparison}
              className="px-2.5 py-1 rounded-full bg-surface border border-forest/20 text-forest text-[10px] font-bold hover:bg-cream-200 active:scale-95 transition-all flex items-center gap-1 shadow-2xs"
            >
              <Scale className="w-3 h-3 text-saffron" />
              <span>Compare Recipe</span>
            </button>
          )}

          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold">
            <Heart className="w-2.5 h-2.5 text-emerald-700 fill-emerald-700" />
            <span>Health Score: {healthScore}/100</span>
          </div>
        </div>
      </div>

      {/* Serving Toggle Info Banner */}
      <div className="flex items-center justify-between text-[11px] text-ink-muted bg-surface/70 px-2.5 py-1.5 rounded-xl border border-forest/10">
        <span>
          Showing estimated values for <strong className="text-ink">{servings} serving(s)</strong>
        </span>
        <span className="text-[10px] font-bold text-forest">
          {servings > 1 ? `Total: ${total.calories} kcal` : `${perServing.calories} kcal/serving`}
        </span>
      </div>

      {/* 1. Macro Cards Grid: Calories, Protein, Carbs, Fat, Fibre, Sugar */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 text-center">
        {/* Calories */}
        <div className="p-2 rounded-xl bg-surface border border-forest/10 shadow-2xs">
          <span className="text-[9px] text-ink-muted uppercase font-bold block">Calories</span>
          <span className="font-black text-sm text-saffron-dark">{perServing.calories}</span>
          <span className="text-[8px] text-ink-subtle block font-semibold">kcal / serv</span>
        </div>

        {/* Protein */}
        <div className="p-2 rounded-xl bg-surface border border-forest/10 shadow-2xs">
          <span className="text-[9px] text-ink-muted uppercase font-bold block">Protein</span>
          <span className="font-black text-sm text-forest">{perServing.protein}g</span>
          <span className="text-[8px] text-ink-subtle block font-semibold">{total.protein}g tot</span>
        </div>

        {/* Carbs */}
        <div className="p-2 rounded-xl bg-surface border border-forest/10 shadow-2xs">
          <span className="text-[9px] text-ink-muted uppercase font-bold block">Carbs</span>
          <span className="font-black text-sm text-amber-800">{perServing.carbs}g</span>
          <span className="text-[8px] text-ink-subtle block font-semibold">{total.carbs}g tot</span>
        </div>

        {/* Fat */}
        <div className="p-2 rounded-xl bg-surface border border-forest/10 shadow-2xs">
          <span className="text-[9px] text-ink-muted uppercase font-bold block">Fat</span>
          <span className="font-black text-sm text-rose-800">{perServing.fat}g</span>
          <span className="text-[8px] text-ink-subtle block font-semibold">{total.fat}g tot</span>
        </div>

        {/* Fibre */}
        <div className="p-2 rounded-xl bg-surface border border-forest/10 shadow-2xs">
          <span className="text-[9px] text-ink-muted uppercase font-bold block">Fibre</span>
          <span className="font-black text-sm text-emerald-700">{perServing.fibre}g</span>
          <span className="text-[8px] text-ink-subtle block font-semibold">{total.fibre}g tot</span>
        </div>

        {/* Sugar */}
        <div className="p-2 rounded-xl bg-surface border border-forest/10 shadow-2xs">
          <span className="text-[9px] text-ink-muted uppercase font-bold block">Sugar</span>
          <span className="font-black text-sm text-ink">{perServing.sugar}g</span>
          <span className="text-[8px] text-ink-subtle block font-semibold">{total.sugar}g tot</span>
        </div>
      </div>

      {/* 2. Visual Macro Breakdown Progress Chart */}
      <div className="space-y-1.5 p-2.5 rounded-xl bg-surface border border-forest/10">
        <div className="flex items-center justify-between text-[10px] font-bold">
          <span className="text-ink">Calorie Macro Breakdown</span>
          <span className="text-ink-muted">
            {calorieBreakdown.proteinPercent}% Protein • {calorieBreakdown.carbsPercent}% Carbs • {calorieBreakdown.fatPercent}% Fat
          </span>
        </div>

        {/* Multi-segment Colored Macro Progress Bar */}
        <div className="h-2.5 w-full bg-cream-200 rounded-full overflow-hidden flex shadow-inner">
          <div
            style={{ width: `${calorieBreakdown.proteinPercent}%` }}
            className="bg-forest h-full transition-all duration-300"
            title={`Protein: ${calorieBreakdown.proteinPercent}%`}
          />
          <div
            style={{ width: `${calorieBreakdown.carbsPercent}%` }}
            className="bg-amber-400 h-full transition-all duration-300"
            title={`Carbs: ${calorieBreakdown.carbsPercent}%`}
          />
          <div
            style={{ width: `${calorieBreakdown.fatPercent}%` }}
            className="bg-rose-400 h-full transition-all duration-300"
            title={`Fat: ${calorieBreakdown.fatPercent}%`}
          />
        </div>

        <div className="flex items-center justify-center gap-4 text-[9px] text-ink-muted font-bold pt-0.5">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-forest" /> Protein
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-400" /> Carbs
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-rose-400" /> Fats
          </span>
        </div>
      </div>

      {/* 3. Healthier Ingredient Substitutions */}
      {healthierAlternatives && healthierAlternatives.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center gap-1 text-[11px] font-bold text-forest">
            <Sparkles className="w-3.5 h-3.5 text-saffron" />
            <span>Healthier Ingredient Alternatives</span>
          </div>

          <div className="space-y-1">
            {healthierAlternatives.map((alt, idx) => (
              <div
                key={idx}
                className="p-2 rounded-xl bg-surface border border-forest/10 flex items-start gap-2 shadow-2xs"
              >
                <TrendingDown className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="flex-1 leading-snug">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-ink">
                      {alt.originalIngredient} <span className="text-ink-subtle">→</span>{' '}
                      <span className="text-emerald-800 font-extrabold">{alt.alternativeIngredient}</span>
                    </span>
                    <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded-md">
                      {alt.calorieImpact}
                    </span>
                  </div>
                  <p className="text-[10px] text-ink-muted mt-0.5">{alt.benefit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Daily Nutrition Summary Integration (if Meal Planner data exists) */}
      {dailyMealSummary && (
        <div className="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80 text-[10px] flex items-center justify-between text-emerald-950">
          <div>
            <span className="font-extrabold block">
              📅 {dailyMealSummary.dayName} Meal Plan Context:
            </span>
            <span className="text-emerald-800 font-medium">
              Daily target: ~2,000 kcal • 55g protein
            </span>
          </div>
          <div className="text-right font-extrabold">
            <span>{dailyMealSummary.totalDayCalories} kcal</span>
            <span className="text-emerald-700 block">({dailyMealSummary.totalDayProtein}g prot)</span>
          </div>
        </div>
      )}

      {/* 5. Non-medical Measurement Disclaimer */}
      <div className="flex items-start gap-1.5 text-[9px] text-ink-subtle leading-tight pt-1 border-t border-forest/10">
        <Info className="w-3 h-3 text-ink-subtle shrink-0 mt-0.5" />
        <p>
          Estimated values based on standard culinary composition data. Cooking methods, oil absorption, and brand differences may alter actual metrics. Not intended as medical prescriptions.
        </p>
      </div>
    </div>
  );
};

