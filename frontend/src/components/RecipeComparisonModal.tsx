import React, { useState, useMemo } from 'react';
import {
  Scale,
  X,
  Check,
  Flame,
  Activity,
  Heart,
  Clock,
  ChevronDown,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Recipe, NutritionComparison } from '../types/recipe.js';
import { compareRecipesNutritionally } from '../services/nutritionService.js';
import { INDIAN_CATALOGUE_RECIPES } from '../data/indianCatalogue.js';

interface RecipeComparisonModalProps {
  recipeA: Recipe;
  isOpen: boolean;
  onClose: () => void;
  savedRecipes?: Recipe[];
}

export const RecipeComparisonModal: React.FC<RecipeComparisonModalProps> = ({
  recipeA,
  isOpen,
  onClose,
  savedRecipes = []
}) => {
  // Candidate pool for Recipe B
  const availableOptions = useMemo(() => {
    const combined = [...savedRecipes, ...INDIAN_CATALOGUE_RECIPES];
    const map = new Map<string, Recipe>();
    combined.forEach((r) => {
      if (r.id !== recipeA.id && !map.has(r.id)) {
        map.set(r.id, r);
      }
    });
    return Array.from(map.values());
  }, [recipeA.id, savedRecipes]);

  const [selectedRecipeBId, setSelectedRecipeBId] = useState<string>(() => {
    return availableOptions[0]?.id || '';
  });

  const recipeB = useMemo(() => {
    return availableOptions.find((r) => r.id === selectedRecipeBId) || availableOptions[0] || null;
  }, [availableOptions, selectedRecipeBId]);

  const comparison: NutritionComparison | null = useMemo(() => {
    if (!recipeB) return null;
    return compareRecipesNutritionally(recipeA, recipeB, 1);
  }, [recipeA, recipeB]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 animate-fadeIn">
      <div className="bg-surface rounded-app max-w-lg w-full max-h-[92vh] overflow-hidden shadow-2xl border border-forest/15 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-forest/10 flex items-center justify-between bg-cream-100/70">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-saffron" />
            <h3 className="font-extrabold text-sm text-forest">Nutritional Recipe Comparison</h3>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-surface border border-forest/10 text-ink flex items-center justify-center hover:bg-cream-200"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 overflow-y-auto space-y-4 text-xs no-scrollbar flex-1">
          {/* Recipe Selectors */}
          <div className="grid grid-cols-2 gap-2">
            {/* Recipe A fixed */}
            <div className="p-2.5 rounded-xl bg-forest/10 border border-forest/20">
              <span className="text-[9px] uppercase font-bold text-forest block">Base Dish</span>
              <span className="font-extrabold text-xs text-forest block truncate">
                {recipeA.name}
              </span>
              <span className="text-[10px] text-ink-muted">
                {recipeA.cuisine} • {recipeA.dietaryType}
              </span>
            </div>

            {/* Recipe B dropdown */}
            <div className="p-2.5 rounded-xl bg-saffron/10 border border-saffron/20">
              <span className="text-[9px] uppercase font-bold text-saffron-dark block">Compare Against</span>
              <select
                value={selectedRecipeBId}
                onChange={(e) => setSelectedRecipeBId(e.target.value)}
                className="w-full bg-surface border border-saffron/30 rounded-lg px-2 py-1 text-xs font-bold text-ink focus:outline-none truncate mt-0.5"
              >
                {availableOptions.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {comparison && (
            <>
              {/* AI Nutritional Verdict Banner */}
              <div className="p-3 rounded-2xl bg-cream-100 border border-forest/15 space-y-1">
                <div className="flex items-center gap-1.5 text-forest font-extrabold text-xs">
                  <Sparkles className="w-3.5 h-3.5 text-saffron" />
                  <span>AI Comparison Verdict</span>
                </div>
                <p className="text-[11px] text-ink leading-relaxed font-medium">
                  {comparison.verdict}
                </p>
                {comparison.keyDifferences.map((diff, i) => (
                  <p key={i} className="text-[10px] text-ink-muted flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-forest shrink-0" />
                    <span>{diff}</span>
                  </p>
                ))}
              </div>

              {/* Side-by-Side Metric Comparison Table */}
              <div className="rounded-2xl border border-forest/15 overflow-hidden bg-surface shadow-2xs">
                <table className="w-full text-xs">
                  <thead className="bg-cream-200/80 text-[10px] uppercase font-extrabold text-ink-muted border-b border-forest/10">
                    <tr>
                      <th className="py-2 px-3 text-left">Nutrient (1 serv)</th>
                      <th className="py-2 px-3 text-center text-forest">{recipeA.name.slice(0, 14)}</th>
                      <th className="py-2 px-3 text-center text-saffron-dark">{comparison.recipeB.recipe.name.slice(0, 14)}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-forest/10 font-medium text-ink">
                    <tr>
                      <td className="py-2 px-3 font-bold text-ink-muted">Calories</td>
                      <td className="py-2 px-3 text-center font-black text-saffron-dark">
                        {comparison.recipeA.nutrition.perServing.calories} kcal
                      </td>
                      <td className="py-2 px-3 text-center font-black text-saffron-dark">
                        {comparison.recipeB.nutrition.perServing.calories} kcal
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-bold text-ink-muted">Protein</td>
                      <td className="py-2 px-3 text-center font-black text-forest">
                        {comparison.recipeA.nutrition.perServing.protein}g
                      </td>
                      <td className="py-2 px-3 text-center font-black text-forest">
                        {comparison.recipeB.nutrition.perServing.protein}g
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-bold text-ink-muted">Carbohydrates</td>
                      <td className="py-2 px-3 text-center">
                        {comparison.recipeA.nutrition.perServing.carbs}g
                      </td>
                      <td className="py-2 px-3 text-center">
                        {comparison.recipeB.nutrition.perServing.carbs}g
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-bold text-ink-muted">Fat</td>
                      <td className="py-2 px-3 text-center">
                        {comparison.recipeA.nutrition.perServing.fat}g
                      </td>
                      <td className="py-2 px-3 text-center">
                        {comparison.recipeB.nutrition.perServing.fat}g
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-bold text-ink-muted">Dietary Fibre</td>
                      <td className="py-2 px-3 text-center font-bold text-emerald-700">
                        {comparison.recipeA.nutrition.perServing.fibre}g
                      </td>
                      <td className="py-2 px-3 text-center font-bold text-emerald-700">
                        {comparison.recipeB.nutrition.perServing.fibre}g
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-bold text-ink-muted">Health Score</td>
                      <td className="py-2 px-3 text-center font-black text-emerald-800">
                        {comparison.recipeA.nutrition.healthScore}/100
                      </td>
                      <td className="py-2 px-3 text-center font-black text-emerald-800">
                        {comparison.recipeB.nutrition.healthScore}/100
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-bold text-ink-muted">Total Cook Time</td>
                      <td className="py-2 px-3 text-center">
                        {recipeA.totalTimeMinutes} min
                      </td>
                      <td className="py-2 px-3 text-center">
                        {comparison.recipeB.recipe.totalTimeMinutes} min
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-cream-100 border-t border-forest/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-full bg-forest text-white font-extrabold text-xs shadow-xs hover:bg-forest-light active:scale-95 transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

