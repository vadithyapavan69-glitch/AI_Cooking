import React, { useState } from 'react';
import {
  X,
  Clock,
  Flame,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Minus,
  Check,
  ShieldAlert,
  ChefHat,
  Bookmark,
  Star,
  ExternalLink,
  Camera
} from 'lucide-react';
import { Recipe, RecipeRatingSummary } from '../types/recipe.js';
import { RecipeImage } from './RecipeImage.js';
import { RecipeReviewsSection } from './RecipeReviewsSection.js';
import { CookingVideoPlayer } from './CookingVideoPlayer.js';
import { NutritionAnalysisSection } from './NutritionAnalysisSection.js';
import { RecipeComparisonModal } from './RecipeComparisonModal.js';
import { useLanguage } from '../i18n/LanguageContext.js';
import {
  translateCookingText,
  translateIngredientName,
  getLocalizedRecipeName,
  getLocalizedRecipeDescription,
  getLocalizedStepInstruction
} from '../services/centralTranslationService.js';

interface RecipeDetailsModalProps {
  recipe: Recipe | null;
  isOpen: boolean;
  onClose: () => void;
  onStartGuidedCooking: (recipe: Recipe, scaledServings: number) => void;
  isSaved?: boolean;
  onToggleSave?: (recipe: Recipe) => void;
  onRecipeRatingUpdated?: (recipeId: string, summary: RecipeRatingSummary) => void;
}

export const RecipeDetailsModal: React.FC<RecipeDetailsModalProps> = ({
  recipe,
  isOpen,
  onClose,
  onStartGuidedCooking,
  isSaved = false,
  onToggleSave,
  onRecipeRatingUpdated
}) => {
  const { language, t } = useLanguage();

  if (!isOpen || !recipe) return null;

  const baseServings = recipe.servings || 2;
  const [servings, setServings] = useState<number>(baseServings);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const [stepTranslations, setStepTranslations] = useState<Record<number, string>>({});
  const [isComparisonOpen, setIsComparisonOpen] = useState<boolean>(false);
  const [ratingSummary, setRatingSummary] = useState<RecipeRatingSummary>(() => {
    return (
      recipe.ratingSummary || {
        recipeId: recipe.id,
        averageRating: 0,
        totalRatings: 0,
        reviewCount: 0,
        bayesianScore: 0
      }
    );
  });

  // Keep ratingSummary updated if recipe changes
  React.useEffect(() => {
    if (recipe) {
      setRatingSummary(
        recipe.ratingSummary || {
          recipeId: recipe.id,
          averageRating: 0,
          totalRatings: 0,
          reviewCount: 0,
          bayesianScore: 0
        }
      );
    }
  }, [recipe]);

  // Translate step instructions when language or recipe changes
  React.useEffect(() => {
    if (!recipe || language === 'en') {
      setStepTranslations({});
      return;
    }
    let isCancelled = false;
    // Set immediate localized steps
    const initialMap: Record<number, string> = {};
    recipe.steps.forEach((st) => {
      initialMap[st.stepNumber] = getLocalizedStepInstruction(st, language);
    });
    setStepTranslations(initialMap);

    Promise.all(
      recipe.steps.map(async (st) => ({
        stepNumber: st.stepNumber,
        text: (language === 'te' && st.instructionTe)
          ? st.instructionTe
          : (language === 'hi' && st.instructionHi)
          ? st.instructionHi
          : await translateCookingText(st.instruction, language)
      }))
    ).then((results) => {
      if (!isCancelled) {
        const map: Record<number, string> = {};
        results.forEach((r) => {
          map[r.stepNumber] = r.text;
        });
        setStepTranslations(map);
      }
    });
    return () => {
      isCancelled = true;
    };
  }, [recipe?.id, language]);

  const scaleFactor = servings / baseServings;

  const scaleQuantity = (qtyStr: string): string => {
    if (scaleFactor === 1) return qtyStr;
    return qtyStr.replace(/(\d+(?:\.\d+)?|\d+\/\d+)/g, (match) => {
      let num = 0;
      if (match.includes('/')) {
        const [n, d] = match.split('/');
        num = parseFloat(n) / parseFloat(d);
      } else {
        num = parseFloat(match);
      }
      if (isNaN(num)) return match;
      const scaled = num * scaleFactor;
      return Number(scaled.toFixed(2)).toString();
    });
  };

  const toggleCheck = (name: string) => {
    setCheckedIngredients((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleStart = () => {
    const scaledRecipe: Recipe = {
      ...recipe,
      servings,
      ingredients: recipe.ingredients.map((ing) => ({
        ...ing,
        quantity: scaleQuantity(ing.quantity)
      }))
    };
    onStartGuidedCooking(scaledRecipe, servings);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4 animate-fadeIn">
      <div className="bg-surface rounded-t-[28px] sm:rounded-app w-full max-w-md max-h-[90vh] overflow-hidden shadow-2xl border border-forest/15 flex flex-col">
        {/* Mobile Drag / Dismiss Bar */}
        <div className="sm:hidden flex justify-center pt-2 pb-1 bg-surface">
          <div className="w-12 h-1 rounded-full bg-ink-subtle/30" />
        </div>

        {/* Hero Photo Banner */}
        <div className="relative h-52 w-full shrink-0 bg-cream-200 overflow-hidden">
          <RecipeImage
            recipe={recipe}
            containerClassName="relative w-full h-full overflow-hidden"
            className="w-full h-full object-cover"
            showAttributionBadge={true}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20 pointer-events-none" />

            {/* Top Actions: Bookmark & Close */}
            <div className="absolute top-3 right-3 flex items-center gap-2 z-20">
              {onToggleSave && (
                <button
                  onClick={() => onToggleSave(recipe)}
                  className={`h-8 px-2.5 rounded-full flex items-center gap-1 text-xs font-bold transition-all backdrop-blur-md active:scale-95 shadow-xs ${
                    isSaved
                      ? 'bg-saffron text-white'
                      : 'bg-black/50 text-white hover:bg-black/70'
                  }`}
                  title={isSaved ? t('savedOffline') : t('saveRecipe')}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} />
                  <span>{isSaved ? t('savedOffline') : t('saveRecipe')}</span>
                </button>
              )}

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center backdrop-blur-sm active:scale-95 hover:bg-black/70"
                aria-label={t('close')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Overlaid Title & Tags */}
            <div className="absolute bottom-3 left-3 right-3 text-white space-y-1 pointer-events-none">
              <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase">
                <span className="px-2 py-0.5 rounded-full bg-saffron text-white">
                  {recipe.cuisine || 'Home Kitchen'}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full ${
                    recipe.dietaryType === 'veg' ? 'bg-emerald-600' : 'bg-rose-600'
                  }`}
                >
                  {recipe.dietaryType === 'veg' ? t('vegDiet') : t('nonVegDiet')}
                </span>
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-amber-300 font-extrabold">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{ratingSummary.averageRating > 0 ? `${ratingSummary.averageRating} (${ratingSummary.totalRatings})` : '★'}</span>
                </span>
              </div>
              <h2 className="text-lg font-extrabold leading-snug line-clamp-2">
                {getLocalizedRecipeName(recipe, language)}
              </h2>
              {language !== 'en' && recipe.name !== getLocalizedRecipeName(recipe, language) && (
                <p className="text-[11px] text-white/80 line-clamp-1 font-medium">
                  {recipe.name}
                </p>
              )}
            </div>
          </RecipeImage>
        </div>

        {/* Scrollable Recipe Info */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1 text-xs no-scrollbar">
          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-4 gap-1.5 p-2 rounded-2xl bg-cream-100/70 border border-forest/10 text-center">
            <div>
              <span className="text-[9px] text-ink-muted uppercase font-bold block">{t('prepTime')}</span>
              <span className="font-extrabold text-xs text-forest">{recipe.prepTimeMinutes}m</span>
            </div>
            <div className="border-l border-forest/10">
              <span className="text-[9px] text-ink-muted uppercase font-bold block">{t('cookTime')}</span>
              <span className="font-extrabold text-xs text-saffron-dark">{recipe.cookTimeMinutes}m</span>
            </div>
            <div className="border-l border-forest/10">
              <span className="text-[9px] text-ink-muted uppercase font-bold block">{t('difficulty')}</span>
              <span className="font-extrabold text-xs text-ink">{recipe.difficulty}</span>
            </div>
            <div className="border-l border-forest/10">
              <span className="text-[9px] text-ink-muted uppercase font-bold block">{t('ratingsAndReviewsTitle')}</span>
              <span className="font-extrabold text-xs text-amber-800 flex items-center justify-center gap-0.5">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500 shrink-0" />
                <span>{ratingSummary.averageRating > 0 ? ratingSummary.averageRating : '★'}</span>
              </span>
            </div>
          </div>

          {/* Recipe Description */}
          <p className="text-ink-muted leading-relaxed">
            {getLocalizedRecipeDescription(recipe, language)}
          </p>

          {/* Section 3: Large Responsive Cooking Video Player */}
          <CookingVideoPlayer recipe={recipe} />

          {/* Servings Scaler */}
          <div className="flex items-center justify-between p-2.5 rounded-2xl bg-surface border border-forest/15 shadow-xs">
            <div className="space-y-0.5">
              <span className="font-bold text-ink block">{t('servings')}</span>
              <span className="text-[10px] text-ink-muted">{t('scaleServingsHelp')}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setServings((prev) => Math.max(1, prev - 1))}
                className="w-7 h-7 rounded-full bg-cream-200 text-forest font-bold flex items-center justify-center hover:bg-cream-300 active:scale-95"
                disabled={servings <= 1}
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-5 text-center font-extrabold text-sm text-ink">{servings}</span>
              <button
                onClick={() => setServings((prev) => Math.min(12, prev + 1))}
                className="w-7 h-7 rounded-full bg-forest text-white font-bold flex items-center justify-center hover:bg-forest-light active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* FEATURE 2: AI Nutrition Analysis Section */}
          <NutritionAnalysisSection
            recipe={recipe}
            servings={servings}
            onOpenComparison={() => setIsComparisonOpen(true)}
          />

          {/* Missing Ingredients Alert if any */}
          {recipe.missingIngredients && recipe.missingIngredients.length > 0 && (
            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200/80 space-y-1">
              <div className="flex items-center gap-1.5 text-amber-900 font-bold">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>{t('missingIngredientsCount')}: {recipe.missingIngredients.length}</span>
              </div>
              <p className="text-[11px] text-amber-800 leading-normal">
                {recipe.missingIngredients.join(', ')}
              </p>
            </div>
          )}

          {/* Ingredient Checklist */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-ink">{t('ingredientsList')}</span>
              <span className="text-[10px] text-ink-muted">✓</span>
            </div>

            <div className="space-y-1.5">
              {recipe.ingredients.map((ing, idx) => {
                const scaledQty = scaleQuantity(ing.quantity);
                const isChecked = Boolean(checkedIngredients[ing.name]);

                return (
                  <div
                    key={idx}
                    onClick={() => toggleCheck(ing.name)}
                    className={`flex items-center gap-2.5 p-2 rounded-xl border transition-all cursor-pointer ${
                      isChecked
                        ? 'bg-cream-100/50 border-forest/10 opacity-60'
                        : ing.isAvailable
                        ? 'bg-surface border-forest/15 hover:border-forest/30'
                        : 'bg-amber-50/50 border-amber-200/60'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                        isChecked
                          ? 'bg-forest border-forest text-white'
                          : 'border-forest/30 bg-surface'
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3" />}
                    </div>

                    <div className="flex-1 flex items-center justify-between">
                      <span className={`font-semibold ${isChecked ? 'line-through text-ink-subtle' : ''}`}>
                        {translateIngredientName(ing.name, language)}
                      </span>
                      <span className="text-[11px] font-bold text-ink-muted">
                        {scaledQty} {!ing.isAvailable && `(${t('missingIngredientsCount')})`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ordered Cooking Steps Preview */}
          <div className="space-y-2">
            <span className="font-bold text-ink block">{t('cookingSteps')}</span>
            <div className="space-y-1.5">
              {recipe.steps.map((st) => (
                <div
                  key={st.stepNumber}
                  className="flex items-start gap-2 p-2 rounded-xl bg-cream-100/60 border border-forest/10 text-[11px]"
                >
                  <span className="w-4 h-4 rounded-full bg-forest text-white flex items-center justify-center shrink-0 font-extrabold text-[9px] mt-0.5">
                    {st.stepNumber}
                  </span>
                  <div className="flex-1">
                    <p className="text-ink leading-relaxed">
                      {stepTranslations[st.stepNumber] || st.instruction}
                    </p>
                    {st.durationSeconds > 0 && (
                      <span className="text-[10px] font-bold text-saffron flex items-center gap-0.5 mt-0.5">
                        <Clock className="w-2.5 h-2.5" />
                        {Math.floor(st.durationSeconds / 60)}m {st.durationSeconds % 60}s {t('stepTimer')}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chef Safety Warning */}
          {recipe.safetyNotes && (
            <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-2 text-amber-900 text-[11px]">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>{recipe.safetyNotes}</span>
            </div>
          )}

          {/* Authentic Photo & Licensing Details */}
          {recipe.imageSource && (
            <div className="p-3 bg-cream-100/70 rounded-2xl border border-forest/15 space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between text-forest font-bold">
                <span className="flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-saffron-dark" />
                  <span>Real Food Photo & Licensing</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[9px] font-extrabold border border-emerald-200">
                  {recipe.imageSource.license || 'Verified'}
                </span>
              </div>

              <div className="text-ink-muted text-[10px] space-y-0.5">
                <div>
                  <span className="font-semibold text-ink">Source: </span>
                  <span>{recipe.imageSource.source}</span>
                  {recipe.imageSource.photographer && (
                    <span>
                      {' '}• Photographer / Contributor:{' '}
                      <strong className="text-ink">{recipe.imageSource.photographer}</strong>
                    </span>
                  )}
                </div>

                {recipe.imageSource.altText && (
                  <div className="text-[10px] text-ink-subtle italic">
                    "{recipe.imageSource.altText}"
                  </div>
                )}

                {recipe.imageSource.originalUrl && (
                  <div className="pt-1">
                    <a
                      href={recipe.imageSource.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] text-saffron-dark hover:underline font-bold"
                    >
                      <span>View original source & license page</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* FEATURE 1: Ratings and Reviews Section */}
          <RecipeReviewsSection
            recipeId={recipe.id}
            recipeName={recipe.name}
            onRatingUpdated={(summary) => {
              setRatingSummary(summary);
              if (onRecipeRatingUpdated) {
                onRecipeRatingUpdated(recipe.id, summary);
              }
            }}
          />
        </div>

        {/* Bottom CTA Bar */}
        <div className="p-3 border-t border-forest/10 bg-cream-50 flex items-center justify-between gap-3 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-ink-muted hover:text-ink"
          >
            {t('close')}
          </button>

          <button
            onClick={handleStart}
            className="flex-1 py-3 px-5 rounded-full bg-forest text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-mobile-cta hover:bg-forest-light active:scale-95 transition-all"
          >
            <Flame className="w-4 h-4 text-saffron fill-saffron" />
            <span>{t('startCooking')}</span>
          </button>
        </div>
      </div>

      {/* Recipe Nutritional Comparison Modal */}
      {isComparisonOpen && (
        <RecipeComparisonModal
          recipeA={recipe}
          isOpen={isComparisonOpen}
          onClose={() => setIsComparisonOpen(false)}
        />
      )}
    </div>
  );
};
