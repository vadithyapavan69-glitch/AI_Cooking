import React, { useState, useEffect, useMemo } from 'react';
import {
  CalendarDays,
  Calendar,
  Sparkles,
  RefreshCw,
  RotateCcw,
  ShoppingCart,
  ChefHat,
  Clock,
  Flame,
  CheckCircle2,
  DollarSign,
  Coins,
  ArrowRight,
  Filter,
  Check,
  X,
  ChevronRight,
  Info
} from 'lucide-react';
import { WeeklyMealPlan, DayPlan, MealSlot, Recipe } from '../types/recipe.js';
import {
  getSavedMealPlan,
  saveMealPlan,
  replaceMealInPlan,
  regenerateDayInPlan,
  buildLocalWeeklyMealPlan
} from '../services/mealPlanStorage.js';
import { fetchWeeklyMealPlan, fetchMealAlternatives } from '../services/api.js';
import { RecipeImage } from './RecipeImage.js';
import { useLanguage } from '../i18n/LanguageContext.js';

interface WeeklyMealPlannerScreenProps {
  onOpenRecipeDetails: (recipe: Recipe) => void;
  onStartCooking: (recipe: Recipe) => void;
  onAddPlanToGrocery: (mealPlan: WeeklyMealPlan) => void;
  onNotification: (type: 'info' | 'success' | 'warning' | 'error', message: string) => void;
  isOnline: boolean;
}

export const WeeklyMealPlannerScreen: React.FC<WeeklyMealPlannerScreenProps> = ({
  onOpenRecipeDetails,
  onStartCooking,
  onAddPlanToGrocery,
  onNotification,
  isOnline
}) => {
  const { t } = useLanguage();
  const [mealPlan, setMealPlan] = useState<WeeklyMealPlan>(() => getSavedMealPlan());
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [isRegenerating, setIsRegenerating] = useState<boolean>(false);

  // Preference Settings Modal
  const [isConfigModalOpen, setIsConfigModalOpen] = useState<boolean>(false);
  const [dietaryPref, setDietaryPref] = useState<'veg' | 'non-veg' | 'mixed'>(mealPlan.dietaryPreference || 'mixed');
  const [dailyBudget, setDailyBudget] = useState<number>(mealPlan.dailyBudget || 500);
  const [exclusionsInput, setExclusionsInput] = useState<string>((mealPlan.exclusions || []).join(', '));

  // Swap Meal Modal
  const [swappingMealSlot, setSwappingMealSlot] = useState<{ dayName: DayPlan['day']; slot: MealSlot['slot']; currentRecipe: Recipe } | null>(null);
  const [alternativeRecipes, setAlternativeRecipes] = useState<Recipe[]>([]);
  const [isLoadingAlternatives, setIsLoadingAlternatives] = useState<boolean>(false);

  const activeDay: DayPlan = useMemo(() => {
    return mealPlan.days[selectedDayIndex] || mealPlan.days[0];
  }, [mealPlan, selectedDayIndex]);

  // Open Swap Modal and fetch alternative meal choices
  const handleOpenSwapModal = async (dayName: DayPlan['day'], slot: MealSlot['slot'], currentRecipe: Recipe) => {
    setSwappingMealSlot({ dayName, slot, currentRecipe });
    setIsLoadingAlternatives(true);
    try {
      const alts = await fetchMealAlternatives(currentRecipe.id, slot, mealPlan.dietaryPreference, mealPlan.exclusions);
      setAlternativeRecipes(alts);
    } catch {
      setAlternativeRecipes([]);
    } finally {
      setIsLoadingAlternatives(false);
    }
  };

  const handleConfirmSwap = (chosenRecipe: Recipe) => {
    if (!swappingMealSlot) return;
    const updated = replaceMealInPlan(mealPlan, swappingMealSlot.dayName, swappingMealSlot.slot, chosenRecipe);
    setMealPlan(updated);
    setSwappingMealSlot(null);
    onNotification('success', `Swapped ${swappingMealSlot.slot} for "${chosenRecipe.name}"`);
  };

  // Regenerate only the active day
  const handleRegenerateCurrentDay = () => {
    const updated = regenerateDayInPlan(mealPlan, activeDay.day);
    setMealPlan(updated);
    onNotification('info', `Regenerated fresh meals for ${activeDay.day}`);
  };

  // Regenerate the complete 7-day week
  const handleRegenerateFullWeek = async () => {
    setIsRegenerating(true);
    try {
      const exclusions = exclusionsInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const newPlan = await fetchWeeklyMealPlan({
        dietaryPreference: dietaryPref,
        dailyBudget,
        exclusions,
        servings: 2
      });

      saveMealPlan(newPlan);
      setMealPlan(newPlan);
      setIsConfigModalOpen(false);
      onNotification('success', 'Generated new 7-Day AI Meal Plan! 📅');
    } catch (err: any) {
      onNotification('error', err?.message || 'Failed to generate meal plan');
    } finally {
      setIsRegenerating(false);
    }
  };

  const slotLabels: Record<MealSlot['slot'], { label: string; icon: string }> = {
    breakfast: { label: 'Breakfast', icon: '🍳' },
    lunch: { label: 'Lunch', icon: '🍲' },
    snack: { label: 'Evening Snack', icon: '☕' },
    dinner: { label: 'Dinner', icon: '🍛' }
  };

  return (
    <div className="space-y-5 animate-fadeIn pb-24">
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-br from-forest via-forest-light to-forest text-white rounded-app p-5 sm:p-6 shadow-mobile-card relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-44 h-44 bg-saffron/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-saffron-light text-xs font-bold border border-white/15">
              <CalendarDays className="w-3.5 h-3.5 text-saffron" />
              <span>Weekly AI Meal Planner</span>
            </div>
            <span className="text-[11px] text-cream-200/90 font-bold">
              Target Budget: ₹{mealPlan.dailyBudget}/day
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-white leading-tight">
            Balanced 7-Day Nutrition & Budget Plan
          </h1>

          <p className="text-xs text-cream-200 font-medium leading-relaxed max-w-lg">
            Structured weekly culinary calendar featuring wholesome Indian meals with balanced daily calories, protein targets, and zero ingredient waste.
          </p>

          {/* Action Row */}
          <div className="pt-2 flex flex-wrap gap-2">
            <button
              onClick={() => onAddPlanToGrocery(mealPlan)}
              className="px-4 py-2.5 rounded-full bg-saffron hover:bg-saffron-dark text-white font-extrabold text-xs flex items-center gap-2 shadow-xs active:scale-95 transition-all"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add Plan to Grocery List</span>
            </button>

            <button
              onClick={() => setIsConfigModalOpen(true)}
              className="px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-2 border border-white/20 active:scale-95 transition-all"
            >
              <Filter className="w-4 h-4" />
              <span>Preferences & Budget</span>
            </button>

            <button
              onClick={handleRegenerateCurrentDay}
              className="px-3.5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-xs flex items-center gap-1.5 border border-white/20 active:scale-95 transition-all"
              title="Regenerate only this day"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Regenerate Day</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Weekly Calendar Days Tab Bar (Mon - Sun) */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        {mealPlan.days.map((d, idx) => {
          const isSelected = selectedDayIndex === idx;
          return (
            <button
              key={d.day}
              onClick={() => setSelectedDayIndex(idx)}
              className={`flex-1 min-w-[70px] p-2.5 rounded-2xl flex flex-col items-center justify-center transition-all duration-200 active:scale-95 border ${
                isSelected
                  ? 'bg-forest text-white border-forest shadow-md font-black scale-102'
                  : 'bg-surface text-ink-muted border-forest/15 hover:border-forest/30 font-semibold'
              }`}
            >
              <span className="text-[10px] uppercase font-bold tracking-tight block">
                {d.dayShort}
              </span>
              <span className={`text-xs mt-0.5 font-extrabold ${isSelected ? 'text-saffron-light' : 'text-forest'}`}>
                {d.dailyCalories} kcal
              </span>
              <span className="text-[9px] text-ink-subtle mt-0.5">
                ₹{d.dailyCost}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. Daily Summary Header */}
      <div className="p-3.5 rounded-2xl bg-surface border border-forest/15 flex flex-wrap items-center justify-between gap-3 shadow-xs text-xs">
        <div>
          <span className="font-extrabold text-sm text-forest block">
            {activeDay.day}'s Planned Meals
          </span>
          <span className="text-[11px] text-ink-muted">
            {mealPlan.dietaryPreference === 'veg' ? 'Vegetarian' : mealPlan.dietaryPreference === 'non-veg' ? 'Non-Vegetarian' : 'Balanced Mix'} • 4 Nourishing Meals
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-[10px] text-ink-muted uppercase font-bold block">Day Total</span>
            <span className="font-black text-sm text-saffron-dark">{activeDay.dailyCalories} kcal</span>
          </div>

          <div className="h-7 w-px bg-forest/15" />

          <div className="text-right">
            <span className="text-[10px] text-ink-muted uppercase font-bold block">Protein</span>
            <span className="font-black text-sm text-forest">{activeDay.dailyProtein}g</span>
          </div>

          <div className="h-7 w-px bg-forest/15" />

          <div className="text-right">
            <span className="text-[10px] text-ink-muted uppercase font-bold block">Est. Cost</span>
            <span className="font-black text-sm text-ink">₹{activeDay.dailyCost}</span>
          </div>
        </div>
      </div>

      {/* 4. Four Meal Cards Grid (Breakfast, Lunch, Snack, Dinner) */}
      <div className="space-y-3">
        {activeDay.meals.map((slotItem) => {
          const slotMeta = slotLabels[slotItem.slot];
          const rec = slotItem.recipe;

          return (
            <div
              key={slotItem.slot}
              className="p-3 sm:p-4 rounded-2xl bg-surface border border-forest/15 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-forest/30 transition-all"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                {/* Recipe Thumbnail */}
                <div
                  onClick={() => onOpenRecipeDetails(rec)}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-cream-200 cursor-pointer shadow-xs group"
                >
                  <RecipeImage
                    recipe={rec}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    containerClassName="w-full h-full"
                  />
                </div>

                {/* Details */}
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase text-saffron-dark">
                    <span>{slotMeta.icon}</span>
                    <span>{slotMeta.label}</span>
                    <span className="text-ink-subtle">•</span>
                    <span className="text-forest font-bold">{rec.cuisine}</span>
                  </div>

                  <h3
                    onClick={() => onOpenRecipeDetails(rec)}
                    className="font-extrabold text-xs sm:text-sm text-ink truncate cursor-pointer hover:text-forest transition-colors"
                  >
                    {rec.name}
                  </h3>

                  <div className="flex items-center gap-2 text-[10px] text-ink-muted font-bold">
                    <span className="flex items-center gap-0.5 text-saffron">
                      <Flame className="w-2.5 h-2.5" />
                      <span>{slotItem.estimatedCalories} kcal</span>
                    </span>
                    <span>•</span>
                    <span className="text-forest">{slotItem.estimatedProtein}g protein</span>
                    <span>•</span>
                    <span className="text-ink-subtle">~₹{slotItem.estimatedCost}</span>
                    <span>•</span>
                    <span>{rec.totalTimeMinutes}m</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Cook & Swap */}
              <div className="flex items-center justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-forest/10">
                <button
                  onClick={() => handleOpenSwapModal(activeDay.day, slotItem.slot, rec)}
                  className="px-3 py-1.5 rounded-full bg-cream-100 hover:bg-cream-200 text-ink font-bold text-xs flex items-center gap-1 border border-forest/10 active:scale-95 transition-all"
                  title="Swap with another meal"
                >
                  <RefreshCw className="w-3 h-3 text-ink-muted" />
                  <span>Swap</span>
                </button>

                <button
                  onClick={() => onStartCooking(rec)}
                  className="px-3.5 py-1.5 rounded-full bg-forest hover:bg-forest-light text-white font-extrabold text-xs flex items-center gap-1 shadow-xs active:scale-95 transition-all"
                >
                  <ChefHat className="w-3.5 h-3.5 text-saffron" />
                  <span>Cook</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 5. Weekly Summary Footer Banner */}
      <div className="p-3.5 rounded-2xl bg-cream-100/70 border border-forest/15 flex items-center justify-between text-xs text-ink-muted">
        <span className="font-bold">
          Weekly Total Cost: <strong className="text-forest">₹{mealPlan.weeklyTotalCost}</strong> • Avg Daily: <strong className="text-saffron-dark">{mealPlan.averageDailyCalories} kcal</strong>
        </span>
        <button
          onClick={() => onAddPlanToGrocery(mealPlan)}
          className="text-forest font-extrabold hover:underline flex items-center gap-1"
        >
          <span>Calculate Grocery Needs</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 6. Swap Meal Modal */}
      {swappingMealSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-surface rounded-app max-w-md w-full max-h-[85vh] overflow-hidden p-5 border border-forest/15 shadow-2xl flex flex-col space-y-4">
            <div className="flex items-center justify-between border-b border-forest/10 pb-3">
              <div>
                <h3 className="font-extrabold text-sm text-forest">
                  Swap {slotLabels[swappingMealSlot.slot].label}
                </h3>
                <span className="text-[10px] text-ink-muted">
                  Current: {swappingMealSlot.currentRecipe.name}
                </span>
              </div>
              <button
                onClick={() => setSwappingMealSlot(null)}
                className="text-ink-subtle hover:text-ink"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto space-y-2 flex-1 no-scrollbar text-xs">
              {isLoadingAlternatives ? (
                <div className="p-8 text-center text-ink-muted font-bold animate-pulse">
                  Loading chef-curated alternative meals...
                </div>
              ) : alternativeRecipes.length === 0 ? (
                <div className="p-6 text-center text-ink-muted font-bold">
                  No matching alternative recipes found.
                </div>
              ) : (
                alternativeRecipes.map((alt) => (
                  <div
                    key={alt.id}
                    onClick={() => handleConfirmSwap(alt)}
                    className="p-3 rounded-2xl bg-cream-100/70 border border-forest/15 hover:border-forest/40 flex items-center justify-between gap-3 cursor-pointer active:scale-98 transition-all"
                  >
                    <div className="space-y-0.5">
                      <span className="font-bold text-xs text-ink block">{alt.name}</span>
                      <span className="text-[10px] text-ink-muted">
                        {alt.cuisine} • {alt.totalTimeMinutes}m • {alt.dietaryType}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-forest text-white text-[10px] font-extrabold shrink-0">
                      Choose
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* 7. Preferences & Budget Modal */}
      {isConfigModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-surface rounded-app max-w-sm w-full p-5 border border-forest/15 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-forest">Meal Plan Preferences</h3>
              <button onClick={() => setIsConfigModalOpen(false)} className="text-ink-subtle hover:text-ink">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              {/* Diet selector */}
              <div>
                <label className="font-bold text-ink block mb-1">Dietary Preference</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['veg', 'non-veg', 'mixed'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setDietaryPref(mode)}
                      className={`py-1.5 rounded-xl font-bold border transition-all ${
                        dietaryPref === mode
                          ? 'bg-forest text-white border-forest'
                          : 'bg-cream-100 text-ink-muted border-forest/15'
                      }`}
                    >
                      {mode === 'veg' ? 'Vegetarian' : mode === 'non-veg' ? 'Non-Veg' : 'Mixed'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Daily Budget */}
              <div>
                <label className="font-bold text-ink block mb-1">
                  Daily Food Budget (₹{dailyBudget})
                </label>
                <input
                  type="range"
                  min="250"
                  max="1500"
                  step="50"
                  value={dailyBudget}
                  onChange={(e) => setDailyBudget(Number(e.target.value))}
                  className="w-full accent-forest cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-ink-muted">
                  <span>₹250/day</span>
                  <span>₹800/day</span>
                  <span>₹1500/day</span>
                </div>
              </div>

              {/* Exclusions */}
              <div>
                <label className="font-bold text-ink block mb-1">Exclusions / Allergens</label>
                <input
                  type="text"
                  placeholder="e.g. peanuts, dairy, gluten"
                  value={exclusionsInput}
                  onChange={(e) => setExclusionsInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-cream-100 border border-forest/15 focus:outline-none focus:ring-2 focus:ring-forest text-xs font-semibold"
                />
                <span className="text-[10px] text-ink-muted block mt-0.5">Comma-separated ingredients to exclude</span>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  onClick={() => setIsConfigModalOpen(false)}
                  className="px-3.5 py-2 rounded-full text-ink-muted font-bold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRegenerateFullWeek}
                  disabled={isRegenerating}
                  className="px-4 py-2 rounded-full bg-forest text-white font-extrabold shadow-xs hover:bg-forest-light active:scale-95 transition-all"
                >
                  {isRegenerating ? 'Generating...' : 'Regenerate 7-Day Plan'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

