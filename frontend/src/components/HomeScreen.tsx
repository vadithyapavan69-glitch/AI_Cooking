import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  Search,
  Award,
  Clock,
  Flame,
  TrendingUp,
  RotateCw,
  ChefHat,
  ArrowRight,
  Zap,
  Heart,
  Filter,
  CheckCircle2,
  MapPin,
  Utensils,
  BookOpen,
  X,
  Compass,
  Info,
  Refrigerator,
  CalendarDays,
  ShoppingCart,
  Activity
} from 'lucide-react';
import { Recipe, CommunityRecipeSummary } from '../types/recipe.js';
import { fetchCommunityRecipes, fetchCatalogueRecipes } from '../services/api.js';
import { filterCatalogue, recommendByPantry, INDIAN_CATALOGUE_RECIPES } from '../data/indianCatalogue.js';
import { getFridgeInventory, getExpiryStatus } from '../services/fridgeStorage.js';
import { getSavedGroceryList } from '../services/groceryStorage.js';
import { getSavedMealPlan } from '../services/mealPlanStorage.js';
import { useLanguage } from '../i18n/LanguageContext.js';
import { RecipeCard } from './RecipeCard.js';
import { RecipeWizard } from './RecipeWizard.js';

interface HomeScreenProps {
  onOpenDiscover: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
  onStartCooking: (recipe: Recipe) => void;
  savedRecipeIds: Set<string>;
  onToggleSave: (recipe: Recipe, e?: React.MouseEvent) => void;
  refreshTrigger?: number;
  ingredients?: string[];
  onNavigateToTab?: (tab: 'fridge' | 'planner' | 'grocery' | 'discover') => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onOpenDiscover,
  onSelectRecipe,
  onStartCooking,
  savedRecipeIds,
  onToggleSave,
  refreshTrigger = 0,
  ingredients = [],
  onNavigateToTab
}) => {
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [visibleCatalogueCount, setVisibleCatalogueCount] = useState<number>(8);

  // Read AI Suite live data
  const fridgeItems = useMemo(() => getFridgeInventory(), [refreshTrigger]);
  const groceryItems = useMemo(() => getSavedGroceryList(), [refreshTrigger]);
  const activeMealPlan = useMemo(() => getSavedMealPlan(), [refreshTrigger]);

  const expiringFridgeCount = useMemo(() => {
    return fridgeItems.filter((i) => getExpiryStatus(i.expiryDate).status === 'expiring_soon').length;
  }, [fridgeItems]);

  const pendingGroceryCount = useMemo(() => {
    return groceryItems.filter((i) => !i.isPurchased).length;
  }, [groceryItems]);

  const [communitySummaries, setCommunitySummaries] = useState<CommunityRecipeSummary[]>([]);
  const [catalogueRecipes, setCatalogueRecipes] = useState<Recipe[]>(INDIAN_CATALOGUE_RECIPES);
  const [isLoadingCommunity, setIsLoadingCommunity] = useState<boolean>(true);
  const [isLoadingCatalogue, setIsLoadingCatalogue] = useState<boolean>(false);
  const [communitySort, setCommunitySort] = useState<'top-rated' | 'most-reviewed' | 'recent'>('top-rated');

  const isSearching = searchQuery.trim().length > 0;

  // Load Community Reviewed Recipes
  const loadCommunityData = async (sortType: 'top-rated' | 'most-reviewed' | 'recent') => {
    setIsLoadingCommunity(true);
    try {
      const res = await fetchCommunityRecipes(sortType, language);
      if (res.success && res.recipes) {
        setCommunitySummaries(res.recipes);
      }
    } catch (err) {
      console.warn('[HomeScreen] Failed to load community recipes:', err);
    } finally {
      setIsLoadingCommunity(false);
    }
  };

  // Load Catalogue with search filter
  const loadCatalogueFiltered = async () => {
    if (!searchQuery.trim()) {
      setCatalogueRecipes(INDIAN_CATALOGUE_RECIPES);
      return;
    }
    setIsLoadingCatalogue(true);
    try {
      const res = await fetchCatalogueRecipes({
        search: searchQuery.trim()
      });
      if (res.success && res.recipes) {
        setCatalogueRecipes(res.recipes);
      }
    } catch (err) {
      console.warn('[HomeScreen] Offline fallback for catalogue recipes:', err);
      const fallback = filterCatalogue({
        search: searchQuery.trim()
      });
      setCatalogueRecipes(fallback);
    } finally {
      setIsLoadingCatalogue(false);
    }
  };

  useEffect(() => {
    loadCommunityData(communitySort);
  }, [communitySort, language, refreshTrigger]);

  useEffect(() => {
    loadCatalogueFiltered();
  }, [searchQuery]);

  // Compute pantry recommendations using user ingredients
  const pantryRecommendations = useMemo(() => {
    const userIngredients =
      ingredients && ingredients.length > 0
        ? ingredients
        : (() => {
            try {
              const saved = localStorage.getItem('aimantra_ingredients');
              return saved ? JSON.parse(saved) : ['Tomatoes', 'Onions', 'Potatoes', 'Rice'];
            } catch {
              return ['Tomatoes', 'Onions', 'Potatoes', 'Rice'];
            }
          })();

    return recommendByPantry(userIngredients, {
      limit: 6
    });
  }, [ingredients]);

  // Extract community recipes
  const communityRecipes = useMemo(() => {
    return communitySummaries.map((s) => s.recipe);
  }, [communitySummaries]);

  // Section: Top Rated by Home Cooks
  const topRatedList = useMemo(() => {
    return communityRecipes.slice(0, 4);
  }, [communityRecipes]);

  // Section: Regional Specialties / Trending
  const trendingList = useMemo(() => {
    return INDIAN_CATALOGUE_RECIPES.filter((r) =>
      ['ind-hyderabadi-chicken-biryani', 'ind-andhra-gongura-mutton', 'ind-punjabi-butter-chicken', 'ind-bengali-sponge-rasgulla', 'ind-maharashtrian-misal-pav', 'ind-kerala-fish-curry'].includes(r.id)
    ).slice(0, 4);
  }, []);

  // Section: Quick Meals (< 25 mins)
  const quickMealsList = useMemo(() => {
    return INDIAN_CATALOGUE_RECIPES.filter((r) => r.totalTimeMinutes <= 25).slice(0, 4);
  }, []);

  // Reset search filter
  const handleClearFilters = () => {
    setSearchQuery('');
  };

  return (
    <div className="space-y-6 pb-20 animate-fadeIn">
      {/* 1. Welcome Board & Intro Banner */}
      <section className="bg-gradient-to-br from-forest to-forest-dark text-white rounded-app p-5 sm:p-7 shadow-mobile-card relative overflow-hidden">
        {/* Subtle decorative background shapes */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-saffron/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-emerald-500/15 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10 max-w-xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-saffron-light text-xs font-bold border border-white/15">
              <Sparkles className="w-3.5 h-3.5 text-saffron" />
              <span>AI MANTRA Chef</span>
            </div>
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-saffron/25 text-amber-200 text-[11px] font-bold border border-saffron/30">
              <span>🇮🇳 {INDIAN_CATALOGUE_RECIPES.length} Indian Dishes • 100% Offline Ready</span>
            </div>
          </div>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-white leading-tight">
            {t('welcomeTitle')}
          </h1>

          <p className="text-xs sm:text-sm text-cream-200 leading-relaxed font-medium">
            {t('introSlogan')}
          </p>

          {/* Primary Action Button: "Cook with My Ingredients" */}
          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              id="home-cook-ingredients-cta"
              onClick={onOpenDiscover}
              className="px-5 py-3 rounded-full bg-gradient-to-r from-saffron to-saffron-dark text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-mobile-cta hover:opacity-95 active:scale-95 transition-all"
            >
              <ChefHat className="w-4 h-4 text-white" />
              <span>{t('cookWithMyIngredients')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                const el = document.getElementById('full-catalogue-section') || document.getElementById('indian-catalogue-browser');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-4 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all"
            >
              <BookOpen className="w-4 h-4 text-saffron-light" />
              <span>{t('catalogueTitle')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Advanced AI Kitchen Suite Cards Grid */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-forest uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-saffron" />
            <span>AI Kitchen Intelligence</span>
          </div>
          <span className="text-[10px] text-ink-muted font-bold">4 Advanced Modules</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {/* Card 1: Smart Fridge */}
          <div
            onClick={() => onNavigateToTab?.('fridge')}
            className="p-3.5 rounded-2xl bg-surface border border-forest/15 hover:border-forest/30 shadow-xs cursor-pointer active:scale-98 transition-all group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-xl bg-forest/10 text-forest flex items-center justify-center group-hover:scale-110 transition-transform">
                <Refrigerator className="w-4 h-4" />
              </div>
              {expiringFridgeCount > 0 ? (
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[9px] font-black animate-pulse">
                  {expiringFridgeCount} expiring
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-cream-200 text-ink-muted text-[9px] font-bold">
                  {fridgeItems.length} items
                </span>
              )}
            </div>

            <div className="mt-2.5">
              <span className="font-extrabold text-xs text-ink block group-hover:text-forest transition-colors">
                Smart Fridge AI
              </span>
              <span className="text-[10px] text-ink-muted leading-tight block mt-0.5">
                Vision expiry scanner & zero-waste cooking
              </span>
            </div>
          </div>

          {/* Card 2: Weekly Meal Planner */}
          <div
            onClick={() => onNavigateToTab?.('planner')}
            className="p-3.5 rounded-2xl bg-surface border border-forest/15 hover:border-forest/30 shadow-xs cursor-pointer active:scale-98 transition-all group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-xl bg-saffron/10 text-saffron-dark flex items-center justify-center group-hover:scale-110 transition-transform">
                <CalendarDays className="w-4 h-4" />
              </div>
              <span className="px-2 py-0.5 rounded-full bg-cream-200 text-ink font-bold text-[9px]">
                7 Days
              </span>
            </div>

            <div className="mt-2.5">
              <span className="font-extrabold text-xs text-ink block group-hover:text-forest transition-colors">
                AI Meal Planner
              </span>
              <span className="text-[10px] text-ink-muted leading-tight block mt-0.5">
                Target calories, macros & ₹{activeMealPlan.dailyBudget}/day budget
              </span>
            </div>
          </div>

          {/* Card 3: Grocery Assistant */}
          <div
            onClick={() => onNavigateToTab?.('grocery')}
            className="p-3.5 rounded-2xl bg-surface border border-forest/15 hover:border-forest/30 shadow-xs cursor-pointer active:scale-98 transition-all group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                <ShoppingCart className="w-4 h-4" />
              </div>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-[9px]">
                {pendingGroceryCount} to buy
              </span>
            </div>

            <div className="mt-2.5">
              <span className="font-extrabold text-xs text-ink block group-hover:text-forest transition-colors">
                Grocery Assistant
              </span>
              <span className="text-[10px] text-ink-muted leading-tight block mt-0.5">
                Auto-syncs plan, skips fridge items
              </span>
            </div>
          </div>

          {/* Card 4: AI Nutrition & Health */}
          <div
            onClick={() => {
              if (catalogueRecipes.length > 0) {
                onSelectRecipe(catalogueRecipes[0]);
              }
            }}
            className="p-3.5 rounded-2xl bg-surface border border-forest/15 hover:border-forest/30 shadow-xs cursor-pointer active:scale-98 transition-all group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Activity className="w-4 h-4" />
              </div>
              <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-900 font-extrabold text-[9px]">
                Health Check
              </span>
            </div>

            <div className="mt-2.5">
              <span className="font-extrabold text-xs text-ink block group-hover:text-forest transition-colors">
                Nutrition Analyzer
              </span>
              <span className="text-[10px] text-ink-muted leading-tight block mt-0.5">
                Calorie scaling, healthy swaps & comparison
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Recipe Search & Step-by-Step Recipe Selection Wizard */}
      <section id="indian-catalogue-browser" className="space-y-4">
        {/* Search Bar */}
        <div className="relative flex items-center bg-surface rounded-full border border-forest/15 px-3.5 py-2.5 shadow-xs focus-within:border-forest focus-within:ring-2 focus-within:ring-forest/10 transition-all">
          <Search className="w-4 h-4 text-ink-subtle shrink-0 ml-1" />
          <input
            id="home-recipe-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchRecipesPlaceholder')}
            className="w-full bg-transparent border-0 px-2.5 text-xs sm:text-sm text-ink placeholder:text-ink-subtle focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-ink-subtle hover:text-ink font-bold px-2 py-0.5 rounded-full"
            >
              ✕
            </button>
          )}
        </div>

        {/* If user is actively searching via the search bar, show search results */}
        {isSearching ? (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-saffron" />
                <h2 className="font-extrabold text-sm sm:text-base text-ink">
                  {catalogueRecipes.length} {t('resultsFound')} for "{searchQuery}"
                </h2>
              </div>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" />
                <span>{t('clearFilters')}</span>
              </button>
            </div>

            {isLoadingCatalogue ? (
              <div className="p-8 rounded-app bg-surface border border-forest/10 text-center space-y-2">
                <Sparkles className="w-6 h-6 text-saffron mx-auto animate-spin" />
                <p className="text-xs text-ink-muted font-medium">{t('creatingRecipesLoading')}</p>
              </div>
            ) : catalogueRecipes.length === 0 ? (
              <div className="p-8 rounded-app bg-cream-100/60 border border-dashed border-forest/15 text-center space-y-2">
                <p className="text-xs text-ink-muted font-medium">
                  No recipes found matching "{searchQuery}".
                </p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-bold text-forest underline"
                >
                  {t('clearFilters')}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {catalogueRecipes.map((recipe) => (
                  <RecipeCard
                    key={`search-${recipe.id}`}
                    recipe={recipe}
                    onSelect={onSelectRecipe}
                    onStartCookingDirect={onStartCooking}
                    isSaved={savedRecipeIds.has(recipe.id)}
                    onToggleSave={onToggleSave}
                  />
                ))}
              </div>
            )}
          </section>
        ) : (
          /* Step-by-Step Recipe Selection Wizard */
          <RecipeWizard
            onSelectRecipe={onSelectRecipe}
            onStartCooking={onStartCooking}
            savedRecipeIds={savedRecipeIds}
            onToggleSave={onToggleSave}
          />
        )}
      </section>

      {/* 3. Section: Pantry Recipe Recommendations ("Cook with Your Pantry Ingredients") */}
      {!isSearching && pantryRecommendations.length > 0 && (
        <section className="space-y-3 pt-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <ChefHat className="w-4 h-4 text-emerald-700" />
              </div>
              <div>
                <h2 className="font-extrabold text-sm sm:text-base text-ink">
                  {t('pantryMatchedTitle')}
                </h2>
                <p className="text-[10px] sm:text-[11px] text-ink-muted">
                  {t('pantryMatchedSubtitle')}
                </p>
              </div>
            </div>

            <button
              onClick={onOpenDiscover}
              className="text-xs font-bold text-forest hover:text-forest-dark flex items-center gap-1"
            >
              <span>+ Add Ingredients</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {pantryRecommendations.map(({ recipe, matchScore, missingIngredients }) => (
              <div key={`pantry-${recipe.id}`} className="relative">
                {/* Match Score Badge Banner */}
                <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1 bg-forest-dark/95 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-xs border border-white/20">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>{matchScore}% Match</span>
                  {missingIngredients.length > 0 && (
                    <span className="text-amber-300 font-normal ml-0.5">
                      • {missingIngredients.length} missing
                    </span>
                  )}
                </div>

                <RecipeCard
                  recipe={recipe}
                  onSelect={onSelectRecipe}
                  onStartCookingDirect={onStartCooking}
                  isSaved={savedRecipeIds.has(recipe.id)}
                  onToggleSave={onToggleSave}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Section: Top Rated by Home Cooks (When no active filters) */}
      {!isSearching && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center">
                <Award className="w-4 h-4 text-amber-700" />
              </div>
              <div>
                <h2 className="font-extrabold text-sm sm:text-base text-ink">
                  {t('topRatedByHomeCooks')}
                </h2>
                <p className="text-[10px] sm:text-[11px] text-ink-muted">
                  {t('topRatedSubtitle')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {/* Sort toggles */}
              <div className="flex items-center bg-cream-200/80 p-0.5 rounded-full border border-forest/10 text-[10px] font-bold">
                <button
                  onClick={() => setCommunitySort('top-rated')}
                  className={`px-2 py-0.5 rounded-full transition-all ${
                    communitySort === 'top-rated' ? 'bg-forest text-white shadow-xs' : 'text-ink-muted'
                  }`}
                >
                  ★ Top
                </button>
                <button
                  onClick={() => setCommunitySort('most-reviewed')}
                  className={`px-2 py-0.5 rounded-full transition-all ${
                    communitySort === 'most-reviewed' ? 'bg-forest text-white shadow-xs' : 'text-ink-muted'
                  }`}
                >
                  Reviews
                </button>
              </div>

              <button
                onClick={() => loadCommunityData(communitySort)}
                disabled={isLoadingCommunity}
                title={t('refreshRecommendations')}
                aria-label={t('refreshRecommendations')}
                className="w-7 h-7 rounded-full bg-cream-100 border border-forest/10 flex items-center justify-center text-ink-muted hover:text-forest active:scale-90 transition-all"
              >
                <RotateCw className={`w-3.5 h-3.5 ${isLoadingCommunity ? 'animate-spin text-saffron' : ''}`} />
              </button>
            </div>
          </div>

          {/* Top-rated grid */}
          {isLoadingCommunity ? (
            <div className="p-8 rounded-app bg-surface border border-forest/10 text-center space-y-2">
              <Sparkles className="w-6 h-6 text-saffron mx-auto animate-spin" />
              <p className="text-xs text-ink-muted font-medium">{t('creatingRecipesLoading')}</p>
            </div>
          ) : topRatedList.length === 0 ? (
            <div className="p-6 rounded-app bg-cream-100/60 border border-dashed border-forest/15 text-center text-xs text-ink-muted">
              {t('noReviewsYet')}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {topRatedList.map((recipe) => (
                <RecipeCard
                  key={`top-${recipe.id}`}
                  recipe={recipe}
                  onSelect={onSelectRecipe}
                  onStartCookingDirect={onStartCooking}
                  isSaved={savedRecipeIds.has(recipe.id)}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* 6. Section: Regional Specialties & Trending (When no active filters) */}
      {!isSearching && trendingList.length > 0 && (
        <section className="space-y-3 pt-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-saffron/15 text-saffron-dark flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-saffron" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm sm:text-base text-ink">
                {t('trendingRecipes')}
              </h2>
              <span className="text-[10px] text-ink-muted">
                {t('communityReviewsTag')} • Authentic Regional Specialties
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {trendingList.map((recipe) => (
              <RecipeCard
                key={`trend-${recipe.id}`}
                recipe={recipe}
                onSelect={onSelectRecipe}
                onStartCookingDirect={onStartCooking}
                isSaved={savedRecipeIds.has(recipe.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </section>
      )}

      {/* 7. Section: Quick Meals (< 25 mins) */}
      {!isSearching && quickMealsList.length > 0 && (
        <section className="space-y-3 pt-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Zap className="w-4 h-4 text-emerald-700" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm sm:text-base text-ink">
                {t('quickMeals')}
              </h2>
              <p className="text-[10px] sm:text-[11px] text-ink-muted">
                {t('quickMealsSubtitle')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {quickMealsList.map((recipe) => (
              <RecipeCard
                key={`quick-${recipe.id}`}
                recipe={recipe}
                onSelect={onSelectRecipe}
                onStartCookingDirect={onStartCooking}
                isSaved={savedRecipeIds.has(recipe.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </section>
      )}

      {/* 8. Section: Explore Complete Indian Catalogue (106 Authentic Dishes) */}
      {!isSearching && (
        <section id="full-catalogue-section" className="space-y-3 pt-3 border-t border-forest/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-forest text-saffron flex items-center justify-center shadow-xs">
                <BookOpen className="w-4 h-4 text-saffron" />
              </div>
              <div>
                <h2 className="font-extrabold text-sm sm:text-base text-ink">
                  {t('browseAllDishes')} ({INDIAN_CATALOGUE_RECIPES.length})
                </h2>
                <p className="text-[10px] sm:text-[11px] text-ink-muted">
                  {t('browseAllDishesSubtitle')}
                </p>
              </div>
            </div>

            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-forest/10 text-forest">
              100% Offline
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {INDIAN_CATALOGUE_RECIPES.slice(0, visibleCatalogueCount).map((recipe) => (
              <RecipeCard
                key={`full-cat-${recipe.id}`}
                recipe={recipe}
                onSelect={onSelectRecipe}
                onStartCookingDirect={onStartCooking}
                isSaved={savedRecipeIds.has(recipe.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>

          {/* Pagination / Expand Buttons */}
          {visibleCatalogueCount < INDIAN_CATALOGUE_RECIPES.length && (
            <div className="flex items-center justify-center gap-2.5 pt-2">
              <button
                onClick={() => setVisibleCatalogueCount((prev) => Math.min(prev + 10, INDIAN_CATALOGUE_RECIPES.length))}
                className="px-5 py-2.5 rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light active:scale-95 transition-all shadow-xs"
              >
                {t('showMoreRecipes')} (+10)
              </button>
              <button
                onClick={() => setVisibleCatalogueCount(INDIAN_CATALOGUE_RECIPES.length)}
                className="px-4 py-2.5 rounded-full bg-cream-200 text-forest text-xs font-bold hover:bg-cream-300 border border-forest/15 active:scale-95 transition-all"
              >
                {t('viewAllRecipes')}
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
