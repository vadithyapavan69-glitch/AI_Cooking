import React, { useState } from 'react';
import {
  Bookmark,
  Clock,
  Flame,
  Trash2,
  Wifi,
  WifiOff,
  CheckCircle2,
  Search,
  ChefHat,
  ArrowRight,
  Star
} from 'lucide-react';
import { Recipe } from '../types/recipe.js';
import { RecipeImage } from './RecipeImage.js';
import { useLanguage } from '../i18n/LanguageContext.js';
import { getLocalizedRecipeName } from '../services/centralTranslationService.js';

interface SavedRecipesScreenProps {
  savedRecipes: Recipe[];
  onSelectRecipe: (recipe: Recipe) => void;
  onStartCooking: (recipe: Recipe) => void;
  onRemoveSavedRecipe: (id: string) => void;
  isOnline: boolean;
  onGoToDiscover: () => void;
}

export const SavedRecipesScreen: React.FC<SavedRecipesScreenProps> = ({
  savedRecipes,
  onSelectRecipe,
  onStartCooking,
  onRemoveSavedRecipe,
  isOnline,
  onGoToDiscover
}) => {
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredRecipes = savedRecipes.filter((r) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      r.name.toLowerCase().includes(q) ||
      (r.nameTe && r.nameTe.toLowerCase().includes(q)) ||
      (r.nameHi && r.nameHi.toLowerCase().includes(q)) ||
      (r.cuisine && r.cuisine.toLowerCase().includes(q)) ||
      r.ingredients.some((i) => i.name.toLowerCase().includes(q) || (i.nameTe && i.nameTe.toLowerCase().includes(q)))
    );
  });

  return (
    <div className="space-y-4 pb-20 animate-fadeIn">
      {/* Top Header Banner with Offline Status */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-2xl bg-forest text-white flex items-center justify-center shadow-xs">
            <Bookmark className="w-5 h-5 fill-saffron text-saffron" />
          </div>
          <div>
            <h1 className="font-extrabold text-base sm:text-lg text-ink">
              {t('vaultTitle')}
            </h1>
            <p className="text-[10px] sm:text-xs text-ink-muted">
              {t('vaultSubtitle', { count: savedRecipes.length })}
            </p>
          </div>
        </div>

        {/* Network Status Badge */}
        <div
          className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 border ${
            isOnline
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-amber-50 text-amber-900 border-amber-300'
          }`}
        >
          {isOnline ? (
            <>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{t('online')}</span>
            </>
          ) : (
            <>
              <WifiOff className="w-3.5 h-3.5 text-amber-700" />
              <span>{t('offline')}</span>
            </>
          )}
        </div>
      </div>

      {/* Offline Assurance Callout Card */}
      <div className="p-3.5 rounded-2xl bg-cream-100/90 border border-forest/10 flex items-start gap-2.5 text-ink">
        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
        <div className="text-[11px] leading-relaxed">
          <span className="font-extrabold text-forest">{t('offlineAssuranceTitle')}: </span>
          <span className="text-ink-muted">{t('offlineAssuranceDesc')}</span>
        </div>
      </div>

      {/* Search Input for Saved Recipes */}
      {savedRecipes.length > 1 && (
        <div className="relative">
          <Search className="absolute left-3.5 top-2.5 w-3.5 h-3.5 text-ink-subtle" />
          <input
            id="saved-recipes-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchSavedPlaceholder')}
            className="w-full pl-9 pr-3 py-2 rounded-full text-xs sm:text-sm bg-surface border border-forest/15 focus:outline-none focus:border-forest text-ink shadow-xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-xs text-ink-subtle hover:text-ink font-bold"
            >
              ✕
            </button>
          )}
        </div>
      )}

      {/* Empty Vault State */}
      {savedRecipes.length === 0 ? (
        <div className="p-8 sm:p-10 rounded-app bg-surface border border-dashed border-forest/20 text-center space-y-3.5 shadow-mobile-subtle">
          <div className="w-16 h-16 mx-auto rounded-full bg-cream-200 flex items-center justify-center text-forest">
            <Bookmark className="w-8 h-8 text-forest/70" />
          </div>

          <div className="space-y-1">
            <h3 className="font-black text-sm sm:text-base text-ink">
              {t('vaultEmptyTitle')}
            </h3>
            <p className="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
              {t('vaultEmptyDesc')}
            </p>
          </div>

          <button
            id="saved-go-to-discover-btn"
            onClick={onGoToDiscover}
            className="px-5 py-2.5 rounded-full bg-forest text-white text-xs font-bold flex items-center gap-2 mx-auto hover:bg-forest-light active:scale-95 transition-all shadow-mobile-cta"
          >
            <ChefHat className="w-4 h-4 text-saffron" />
            <span>{t('navDiscover')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : filteredRecipes.length === 0 ? (
        <div className="p-6 rounded-2xl bg-surface border border-forest/10 text-center text-xs text-ink-muted">
          No saved recipes matched "{searchQuery}".
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {filteredRecipes.map((recipe) => (
            <article
              key={recipe.id}
              onClick={() => onSelectRecipe(recipe)}
              className="bg-surface rounded-app overflow-hidden border border-forest/10 hover:border-forest/25 transition-all shadow-mobile-card cursor-pointer group flex flex-col"
            >
              {/* Image banner */}
              <div className="relative h-40 w-full bg-cream-200 overflow-hidden">
                <RecipeImage
                  recipe={recipe}
                  containerClassName="relative w-full h-full overflow-hidden"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  showAttributionBadge={true}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />

                  {/* Floating Top Badges */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between z-10">
                    <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md text-forest text-[10px] font-bold shadow-xs">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>{t('availableOffline')}</span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm(t('removeSavedConfirm', { name: recipe.name }))) {
                          onRemoveSavedRecipe(recipe.id);
                        }
                      }}
                      className="w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-rose-600 hover:text-white transition-colors"
                      title="Remove from saved recipes"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Title banner over image */}
                  <div className="absolute bottom-2 left-2.5 right-2.5 text-white pointer-events-none">
                    <span className="text-[10px] font-bold text-saffron-light uppercase tracking-wider block">
                      {recipe.cuisine || 'Home Cooking'} • {recipe.steps.length} {t('cookingSteps')}
                    </span>
                    <h3 className="font-black text-sm sm:text-base text-white truncate drop-shadow-sm">
                      {getLocalizedRecipeName(recipe, language)}
                    </h3>
                    {language !== 'en' && recipe.name !== getLocalizedRecipeName(recipe, language) && (
                      <span className="text-[10px] text-white/80 truncate block leading-none">
                        {recipe.name}
                      </span>
                    )}
                  </div>
                </RecipeImage>
              </div>

              {/* Bottom Details & Quick Cook Action */}
              <div className="p-3.5 flex items-center justify-between gap-2 text-xs flex-1">
                <div className="flex items-center gap-2 text-ink-muted text-[11px] font-semibold">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-saffron" />
                    {recipe.totalTimeMinutes}m {t('totalTime')}
                  </span>
                  <span>•</span>
                  <span>{recipe.servings} {t('servings')}</span>
                  {recipe.ratingSummary && recipe.ratingSummary.averageRating > 0 && (
                    <>
                      <span>•</span>
                      <span className="flex items-center gap-0.5 text-amber-700 font-bold">
                        <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                        {recipe.ratingSummary.averageRating}
                      </span>
                    </>
                  )}
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartCooking(recipe);
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-forest text-white text-xs font-bold flex items-center gap-1 hover:bg-forest-light active:scale-95 transition-all shadow-xs shrink-0"
                >
                  <Flame className="w-3 h-3 text-saffron fill-saffron" />
                  <span>{t('cookNow')}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
