import React, { useState, useEffect } from 'react';
import { Award, Star, Clock, Flame, Sparkles, TrendingUp, MessageSquare, History, Bookmark, RotateCw } from 'lucide-react';
import { CommunityRecipeSummary, Recipe } from '../types/recipe.js';
import { fetchCommunityRecipes } from '../services/api.js';
import { RecipeImage } from './RecipeImage.js';

interface CommunitySectionProps {
  onSelectRecipe: (recipe: Recipe) => void;
  onStartCooking: (recipe: Recipe) => void;
  savedRecipeIds: Set<string>;
  onToggleSave: (recipe: Recipe, e: React.MouseEvent) => void;
  refreshTrigger?: number;
  isOnline?: boolean;
}

export const CommunitySection: React.FC<CommunitySectionProps> = ({
  onSelectRecipe,
  onStartCooking,
  savedRecipeIds,
  onToggleSave,
  refreshTrigger = 0,
  isOnline = true
}) => {
  const [sort, setSort] = useState<'top-rated' | 'most-reviewed' | 'recent'>('top-rated');
  const [communityRecipes, setCommunityRecipes] = useState<CommunityRecipeSummary[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadCommunityData = async (activeSort: 'top-rated' | 'most-reviewed' | 'recent') => {
    setIsLoading(true);
    try {
      const res = await fetchCommunityRecipes(activeSort);
      if (res.success && res.recipes) {
        setCommunityRecipes(res.recipes);
      }
    } catch (err) {
      console.warn('Failed to load community recommendations:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCommunityData(sort);
  }, [sort, refreshTrigger]);

  // When network comes back online, automatically refresh community favorites
  useEffect(() => {
    if (isOnline) {
      loadCommunityData(sort);
    }
  }, [isOnline]);

  return (
    <section className="space-y-3 pt-2">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Award className="w-4 h-4 text-saffron fill-saffron/20" />
          <h2 className="font-extrabold text-sm sm:text-base text-ink">
            Top Rated by Home Cooks
          </h2>
        </div>

        {/* Sort Filter Pills & Refresh */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1 bg-cream-100 p-0.5 rounded-full border border-forest/10 text-[10px]">
            <button
              onClick={() => setSort('top-rated')}
              className={`px-2 py-0.5 rounded-full font-bold transition-all ${
                sort === 'top-rated'
                  ? 'bg-forest text-white shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              ★ Top
            </button>
            <button
              onClick={() => setSort('most-reviewed')}
              className={`px-2 py-0.5 rounded-full font-bold transition-all ${
                sort === 'most-reviewed'
                  ? 'bg-forest text-white shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              Reviews
            </button>
            <button
              onClick={() => setSort('recent')}
              className={`px-2 py-0.5 rounded-full font-bold transition-all ${
                sort === 'recent'
                  ? 'bg-forest text-white shadow-xs'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              Recent
            </button>
          </div>

          <button
            onClick={() => loadCommunityData(sort)}
            disabled={isLoading}
            className="w-6 h-6 rounded-full bg-cream-100 border border-forest/10 flex items-center justify-center text-ink-muted hover:text-forest active:scale-90 transition-all"
            title="Refresh community recommendations"
            aria-label="Refresh community recommendations"
          >
            <RotateCw className={`w-3 h-3 ${isLoading ? 'animate-spin text-saffron' : ''}`} />
          </button>
        </div>
      </div>

      <p className="text-[11px] text-ink-muted leading-tight">
        Community favorites ranked by Bayesian score so genuine well-tested meals shine.
      </p>

      {/* Horizontal Scroll / Stack of Community Recipe Cards */}
      {isLoading ? (
        <div className="p-6 rounded-app bg-surface border border-forest/10 text-center text-xs text-ink-muted space-y-2">
          <Sparkles className="w-5 h-5 text-saffron mx-auto animate-spin" />
          <p>Loading community favorites...</p>
        </div>
      ) : communityRecipes.length === 0 ? (
        <div className="p-4 rounded-app bg-cream-100/60 border border-dashed border-forest/15 text-center text-xs text-ink-muted">
          No community recipes available yet. Rate a recipe to start the rankings!
        </div>
      ) : (
        <div className="space-y-2.5">
          {communityRecipes.map((item) => {
            const recipe = item.recipe;
            const summary = item.ratingSummary;
            const isSaved = savedRecipeIds.has(recipe.id);

            return (
              <div
                key={recipe.id}
                onClick={() => onSelectRecipe(recipe)}
                className="bg-surface rounded-2xl p-2.5 border border-forest/10 hover:border-forest/25 transition-all shadow-xs cursor-pointer active:scale-[0.99] flex gap-3 items-center group"
              >
                {/* Thumbnail */}
                <RecipeImage
                  recipe={recipe}
                  containerClassName="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-cream-200"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  showAttributionBadge={false}
                >
                  {item.isDemo && (
                    <span className="absolute bottom-1 left-1 right-1 text-center bg-black/75 text-amber-300 text-[8px] font-extrabold px-1 rounded-sm backdrop-blur-xs z-10">
                      Curated
                    </span>
                  )}
                </RecipeImage>

                {/* Info */}
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px]">
                    <span
                      className={`px-1.5 py-0.2 rounded-full font-bold uppercase ${
                        recipe.dietaryType === 'veg'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {recipe.dietaryType === 'veg' ? 'Veg' : 'Non-Veg'}
                    </span>
                    <span className="text-ink-subtle">•</span>
                    <span className="text-ink-muted font-semibold flex items-center gap-0.5">
                      <Clock className="w-2.5 h-2.5" />
                      {recipe.totalTimeMinutes}m
                    </span>
                  </div>

                  <h3 className="font-extrabold text-xs sm:text-sm text-ink truncate group-hover:text-forest transition-colors">
                    {recipe.name}
                  </h3>

                  {/* Rating & Review Count */}
                  <div className="flex items-center gap-2 text-[11px]">
                    <div className="flex items-center gap-1 text-amber-900 font-bold bg-amber-50 px-1.5 py-0.5 rounded-md border border-amber-200/80">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span>{summary.averageRating > 0 ? summary.averageRating : 'New'}</span>
                    </div>

                    <span className="text-[10px] text-ink-muted font-medium">
                      {summary.totalRatings} {summary.totalRatings === 1 ? 'review' : 'reviews'}
                    </span>
                  </div>
                </div>

                {/* Actions: Bookmark & Cook */}
                <div className="flex items-center gap-1.5 shrink-0 pr-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(recipe, e);
                    }}
                    className={`p-2 rounded-full text-xs active:scale-90 transition-all shadow-xs ${
                      isSaved
                        ? 'bg-saffron text-white'
                        : 'bg-cream-200 text-ink-muted hover:text-saffron'
                    }`}
                    title={isSaved ? 'Saved offline (Tap to remove)' : 'Save for offline cooking'}
                    aria-label={isSaved ? 'Saved offline' : 'Save recipe'}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onStartCooking(recipe);
                    }}
                    className="p-2 rounded-full bg-forest text-white text-xs hover:bg-forest-light active:scale-90 transition-all shadow-xs"
                    title="Cook this recipe"
                    aria-label="Cook this recipe"
                  >
                    <Flame className="w-3.5 h-3.5 text-saffron fill-saffron" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
