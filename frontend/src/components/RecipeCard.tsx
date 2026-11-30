import React from 'react';
import { Clock, CheckCircle2, AlertTriangle, Flame, Bookmark, Star, Film } from 'lucide-react';
import { Recipe } from '../types/recipe.js';
import { useLanguage } from '../i18n/LanguageContext.js';
import { RecipeImage } from './RecipeImage.js';
import { getLocalizedRecipeName } from '../services/centralTranslationService.js';

interface RecipeCardProps {
  recipe: Recipe;
  onSelect: (recipe: Recipe) => void;
  onStartCookingDirect: (recipe: Recipe) => void;
  isSaved?: boolean;
  onToggleSave?: (recipe: Recipe, e: React.MouseEvent) => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  recipe,
  onSelect,
  onStartCookingDirect,
  isSaved = false,
  onToggleSave
}) => {
  const { language, t } = useLanguage();
  const availableCount = recipe.ingredients.filter((i) => i.isAvailable).length;
  const totalCount = recipe.ingredients.length;
  const matchPercent = totalCount > 0 ? Math.round((availableCount / totalCount) * 100) : 100;
  const rating = recipe.ratingSummary;

  // Multilingual title selection via central translation service
  const primaryTitle = getLocalizedRecipeName(recipe, language);

  const secondaryTitle =
    language !== 'en' && primaryTitle !== recipe.name
      ? recipe.name
      : language === 'en' && recipe.nameTe
      ? recipe.nameTe
      : null;

  return (
    <article
      onClick={() => onSelect(recipe)}
      className="bg-surface rounded-app overflow-hidden shadow-mobile-card border border-forest/10 hover:border-forest/30 transition-all duration-200 cursor-pointer active:scale-[0.99] group flex flex-col"
    >
      {/* High-Resolution Recipe Photo Header */}
      <div className="relative h-44 w-full overflow-hidden bg-cream-200">
        <RecipeImage
          recipe={recipe}
          containerClassName="w-full h-full"
          showAttributionBadge={true}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

        {/* Top Floating Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1 z-10">
          {/* Prep + Cook Time Pill */}
          <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md text-forest text-[11px] font-bold shadow-xs">
            <Clock className="w-3 h-3 text-saffron" />
            <span>{recipe.totalTimeMinutes}m {t('totalTime')}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Dietary Tag */}
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide uppercase shadow-xs ${
                recipe.dietaryType === 'veg'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-rose-600 text-white'
              }`}
            >
              {recipe.dietaryType === 'veg' ? t('vegDiet') : t('nonVegDiet')}
            </span>

            {/* Offline Bookmark Button */}
            {onToggleSave && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSave(recipe, e);
                }}
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-all shadow-xs backdrop-blur-md active:scale-90 ${
                  isSaved
                    ? 'bg-saffron text-white'
                    : 'bg-white/90 text-ink-muted hover:text-saffron'
                }`}
                title={isSaved ? t('savedOffline') : t('saveRecipe')}
                aria-label={isSaved ? t('savedOffline') : t('saveRecipe')}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} />
              </button>
            )}
          </div>
        </div>

        {/* Region & Cuisine Tag on Photo */}
        {recipe.region && (
          <div className="absolute top-10 left-2.5 z-10">
            <span className="px-2 py-0.5 rounded-md bg-forest/80 backdrop-blur-md text-cream-100 text-[10px] font-bold border border-white/10 shadow-xs">
              {recipe.region} {recipe.state ? `• ${recipe.state}` : ''}
            </span>
          </div>
        )}

        {/* Cooking Video Badge */}
        {recipe.videoUrl && (
          <div className="absolute top-10 right-2.5 z-10">
            <span className="px-2 py-0.5 rounded-md bg-gradient-to-r from-saffron to-saffron-dark text-white text-[10px] font-black flex items-center gap-1 shadow-xs border border-white/20 backdrop-blur-xs">
              <Film className="w-3 h-3 text-white fill-white/20" />
              <span>{t('watchCookingVideo')}</span>
            </span>
          </div>
        )}

        {/* Bottom Banner Over Photo */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white text-[11px] z-10">
          <span className="font-bold flex items-center gap-1 drop-shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>{matchPercent}% {t('availableIngredientsCount', { count: availableCount })}</span>
          </span>

          <span className="font-semibold text-white/90 drop-shadow-sm">
            {recipe.servings} {t('servings')} • {t(recipe.difficulty.toLowerCase() === 'easy' ? 'easy' : recipe.difficulty.toLowerCase() === 'medium' ? 'medium' : 'hard')}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-1 font-bold text-saffron-dark uppercase tracking-wider text-[10px]">
              <span>{recipe.category || recipe.cuisine || 'Cuisine'}</span>
              <span>•</span>
              <span>{recipe.prepTimeMinutes}m {t('prepTime')} / {recipe.cookTimeMinutes}m {t('cookTime')}</span>
            </div>

            {/* Rating Pill */}
            {rating && rating.totalRatings > 0 ? (
              <div
                className="flex items-center gap-0.5 text-amber-800 font-extrabold bg-amber-50 px-1.5 py-0.2 rounded-md border border-amber-200"
                title={`${rating.totalRatings} ratings (${rating.reviewCount} written reviews)`}
              >
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                <span>{rating.averageRating}</span>
                <span className="text-[9px] text-amber-700 font-normal">({rating.totalRatings})</span>
              </div>
            ) : (
              <div className="flex items-center gap-0.5 text-ink-subtle text-[10px] font-semibold bg-cream-100 px-1.5 py-0.2 rounded-md border border-forest/10">
                <Star className="w-2.5 h-2.5 text-amber-400" />
                <span>★ New</span>
              </div>
            )}
          </div>

          <h3 className="font-extrabold text-sm sm:text-base text-ink line-clamp-1 leading-snug group-hover:text-forest transition-colors mt-0.5">
            {primaryTitle}
          </h3>

          {secondaryTitle && (
            <p className="text-[11px] text-saffron-dark font-medium line-clamp-1 italic">
              {secondaryTitle}
            </p>
          )}

          <p className="text-xs text-ink-muted line-clamp-2 leading-relaxed mt-1">
            {recipe.description}
          </p>
        </div>

        {/* Missing Ingredients or Ready Pill */}
        <div className="pt-2 border-t border-forest/10 flex items-center justify-between gap-2">
          {recipe.missingIngredients && recipe.missingIngredients.length > 0 ? (
            <span className="text-[11px] text-amber-800 font-semibold flex items-center gap-1 truncate max-w-[210px]">
              <AlertTriangle className="w-3 h-3 text-amber-600 shrink-0" />
              <span className="truncate">{t('missingIngredientsCount', { count: recipe.missingIngredients.length })}: {recipe.missingIngredients.slice(0, 2).join(', ')}</span>
            </span>
          ) : (
            <span className="text-[11px] text-emerald-800 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span>{t('availableIngredientsCount', { count: recipe.ingredients.length })} ✓</span>
            </span>
          )}

          {/* Quick Cook Trigger */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStartCookingDirect(recipe);
            }}
            className="px-3.5 py-1.5 rounded-full bg-forest text-white text-xs font-bold flex items-center gap-1 hover:bg-forest-light active:scale-95 transition-all shadow-xs shrink-0"
          >
            <Flame className="w-3.5 h-3.5 text-saffron fill-saffron" />
            <span>{t('cookNow')}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
