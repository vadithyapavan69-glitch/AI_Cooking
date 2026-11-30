import React, { useState, useMemo, useEffect } from 'react';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  ChefHat,
  Filter,
  Utensils,
  MapPin,
  Flame,
  Clock,
  Compass,
  AlertCircle,
  HelpCircle,
  X
} from 'lucide-react';
import { Recipe } from '../types/recipe.js';
import { INDIAN_CATALOGUE_RECIPES, isVeganRecipe } from '../data/indianCatalogue.js';
import { useLanguage } from '../i18n/LanguageContext.js';
import { RecipeCard } from './RecipeCard.js';

export type MealChoice = 'breakfast' | 'lunch' | 'dinner' | 'snack';
export type DietChoice = 'veg' | 'non-veg' | 'vegan';
export type RegionChoice = 'all' | 'South Indian' | 'North Indian' | 'West Indian' | 'East & Northeast';

interface RecipeWizardProps {
  onSelectRecipe: (recipe: Recipe) => void;
  onStartCooking: (recipe: Recipe) => void;
  savedRecipeIds: Set<string>;
  onToggleSave: (recipe: Recipe, e?: React.MouseEvent) => void;
  onFilterChange?: (active: boolean) => void;
}

export const RecipeWizard: React.FC<RecipeWizardProps> = ({
  onSelectRecipe,
  onStartCooking,
  savedRecipeIds,
  onToggleSave,
  onFilterChange
}) => {
  const { language, t } = useLanguage();

  // Wizard Step: 1 = Meal, 2 = Diet, 3 = Region, 4 = Category, 5 = Matching Results
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Wizard Selections
  const [selectedMeal, setSelectedMeal] = useState<MealChoice | null>(null);
  const [selectedDiet, setSelectedDiet] = useState<DietChoice | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<RegionChoice | null>('all');
  const [selectedCategory, setSelectedCategory] = useState<string | null>('all');

  // Notify parent if active filter
  useEffect(() => {
    const isActive = currentStep === 5 || selectedMeal !== null || selectedDiet !== null;
    onFilterChange?.(isActive);
  }, [currentStep, selectedMeal, selectedDiet, onFilterChange]);

  // Unique recipes catalog count
  const uniqueCatalogueRecipes = useMemo(() => {
    const seen = new Set<string>();
    return INDIAN_CATALOGUE_RECIPES.filter((r) => {
      if (seen.has(r.id)) return false;
      seen.add(r.id);
      return true;
    });
  }, []);

  // Dynamic regional counts derived strictly from the unique catalogue recipes
  const regionCounts = useMemo(() => {
    const counts = {
      all: uniqueCatalogueRecipes.length,
      south: uniqueCatalogueRecipes.filter((r) => r.region === 'South Indian').length,
      north: uniqueCatalogueRecipes.filter((r) => r.region === 'North Indian').length,
      west: uniqueCatalogueRecipes.filter((r) => r.region === 'West Indian').length,
      eastNe: uniqueCatalogueRecipes.filter((r) => r.region === 'East & Northeast').length
    };
    return counts;
  }, [uniqueCatalogueRecipes]);

  // Step 1: Meal options with authentic appetizing food photography
  const MEAL_OPTIONS = [
    {
      id: 'breakfast' as MealChoice,
      icon: '🍳',
      label: t('mealBreakfast'),
      tag: 'Morning energy',
      tagTe: 'ఉదయపు శక్తి',
      tagHi: 'सुबह की ऊर्जा',
      imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
      altText: 'Crispy Dosa on Hot Tawa & Idli Breakfast'
    },
    {
      id: 'lunch' as MealChoice,
      icon: '🍛',
      label: t('mealLunch'),
      tag: 'Wholesome & satisfying',
      tagTe: 'పరిపూర్ణ భోజనం',
      tagHi: 'पौष्टिक व संतोषजनक',
      imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      altText: 'Wholesome Indian Lunch Thali with Dal, Rice & Curries'
    },
    {
      id: 'dinner' as MealChoice,
      icon: '🍽️',
      label: t('mealDinner'),
      tag: 'Comforting & light',
      tagTe: 'తేలికైన రాత్రి భోజనం',
      tagHi: 'स्वादिष्ट रात का भोजन',
      imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
      altText: 'Hot Phulka Roti on Tawa & Rich Simmering Dinner Curry'
    },
    {
      id: 'snack' as MealChoice,
      icon: '🍿',
      label: t('mealSnack'),
      tag: 'Quick bites & chaat',
      tagTe: 'త్వరిత చిరుతిండ్లు',
      tagHi: 'झटपट स्नैक्स व चाट',
      imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
      altText: 'Crispy Samosas & Savory Indian Snacks'
    }
  ];

  // Step 2: Food Preference options with authentic food photography
  const DIET_OPTIONS = [
    {
      id: 'veg' as DietChoice,
      icon: '🥬',
      title: t('dietVeg'),
      desc: t('wizardVegDesc'),
      color: 'emerald',
      imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
      altText: 'Fresh Rich Vegetarian Paneer & Vegetable Delicacies'
    },
    {
      id: 'non-veg' as DietChoice,
      icon: '🍗',
      title: t('dietNonVeg'),
      desc: t('wizardNonVegDesc'),
      color: 'rose',
      imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
      altText: 'Aromatic Chicken Dum Biryani & Tender Meat Curries'
    },
    {
      id: 'vegan' as DietChoice,
      icon: '🌱',
      title: t('dietVegan'),
      desc: t('wizardVeganDesc'),
      color: 'teal',
      note: t('wizardVeganExcludedNote'),
      imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      altText: 'Pure Plant-Based Lentil Dal & Wholesome Vegan Delicacies'
    }
  ];

  // Step 3: Cuisine Region options with dynamic live count badges & regional dish photography
  const REGION_OPTIONS = [
    {
      id: 'all' as RegionChoice,
      name: t('allRegions'),
      icon: '🇮🇳',
      count: regionCounts.all,
      states: 'AP • TS • TN • KA • KL • PB • RJ • MH • WB • OD • NE',
      highlight: 'Complete Indian Culinary Heritage',
      imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
      altText: 'Pan-Indian Culinary Heritage & Assorted Regional Dishes'
    },
    {
      id: 'South Indian' as RegionChoice,
      name: t('southIndian'),
      icon: '🌴',
      count: regionCounts.south,
      states: 'AP • TS • TN • KA • KL',
      highlight: 'Dosa, Biryani, Pappu, Rasam, Stew',
      imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
      altText: 'Authentic South Indian Dosa, Idli & Filter Coffee'
    },
    {
      id: 'North Indian' as RegionChoice,
      name: t('northIndian'),
      icon: '🏔️',
      count: regionCounts.north,
      states: 'PB • RJ • JK • UP',
      highlight: 'Chole, Butter Chicken, Rajma, Paneer',
      imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80',
      altText: 'North Indian Tandoori Roti, Naan & Rich Curries'
    },
    {
      id: 'West Indian' as RegionChoice,
      name: t('westIndian'),
      icon: '🌊',
      count: regionCounts.west,
      states: 'MH • GA • GJ',
      highlight: 'Misal Pav, Dhokla, Fish Curry, Thalipeeth',
      imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80',
      altText: 'West Indian Pav Bhaji, Dhokla & Coastal Curries'
    },
    {
      id: 'East & Northeast' as RegionChoice,
      name: t('eastNeIndian'),
      icon: '🌿',
      count: regionCounts.eastNe,
      states: 'WB • OD • AS • NE',
      highlight: 'Fish Tenga, Dalma, Momos, Rosogolla',
      imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bengali%20Fish%20Thali.jpg?width=600',
      posterUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bengali%20Fish%20Thali.jpg?width=600',
      altText: 'Traditional East & Northeast Indian Cuisine & Thali'
    }
  ];

  // Step 4: Category definitions with category-specific food photography
  const CATEGORY_DEFINITIONS = [
    {
      id: 'all',
      label: t('allCategories'),
      icon: '✨',
      imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
      altText: 'All Indian Delicacies'
    },
    {
      id: 'Rice & Biryani',
      label: t('categoryRiceBiryani'),
      icon: '🍚',
      imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
      altText: 'Aromatic Dum Biryani & Fragrant Rice Dishes'
    },
    {
      id: 'Curry & Dal',
      label: t('categoryCurryDal'),
      icon: '🍲',
      imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      altText: 'Rich Simmering Curry & Creamy Dal Dishes'
    },
    {
      id: 'Breakfast & Tiffin',
      label: t('categoryBreakfast'),
      icon: '🥞',
      imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
      altText: 'Fresh Crispy Dosa & Steamed Tiffin Delights'
    },
    {
      id: 'Roti & Bread',
      label: t('categoryBreadRoti'),
      icon: '🫓',
      imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80',
      altText: 'Fresh Tandoori Roti, Naan & Phulka Breads'
    },
    {
      id: 'Snacks & Street Food',
      label: t('categorySnacks'),
      icon: '🥟',
      imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
      posterUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
      altText: 'Crispy Sizzling Samosas & Savory Street Snacks'
    },
    {
      id: 'Sweets & Desserts',
      label: t('categorySweets'),
      icon: '🍮',
      imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gulab_jamun_(subcontinental_dessert).jpg?width=600',
      posterUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gulab_jamun_(subcontinental_dessert).jpg?width=600',
      altText: 'Golden Gulab Jamun & Traditional Indian Sweets'
    },
    {
      id: 'Fish & Seafood',
      label: t('categorySeafood'),
      icon: '🦐',
      imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bengali%20Fish%20Thali.jpg?width=600',
      posterUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bengali%20Fish%20Thali.jpg?width=600',
      altText: 'Coastal Fish & Seafood Curries'
    }
  ];

  // Helper: check if recipe matches a category
  const matchesCategory = (recipe: Recipe, catId: string): boolean => {
    if (catId === 'all') return true;
    const rc = recipe.category?.toLowerCase() || '';
    if (catId === 'Fish & Seafood') {
      return rc === 'seafood' || rc === 'fish & seafood';
    }
    if (catId === 'Roti & Bread') {
      return rc === 'bread & roti' || rc === 'roti & bread';
    }
    if (rc === 'chutney & pickles' && catId === 'Curry & Dal') {
      return true;
    }
    return rc === catId.toLowerCase();
  };

  // Helper: check if recipe matches the selected diet
  const matchesDiet = (recipe: Recipe, diet: DietChoice | null): boolean => {
    if (!diet) return true;
    if (diet === 'veg') return recipe.dietaryType === 'veg';
    if (diet === 'non-veg') return recipe.dietaryType === 'non-veg';
    if (diet === 'vegan') return isVeganRecipe(recipe);
    return true;
  };

  // Compute pool of recipes matching current step 1..3 selections
  const currentPool = useMemo(() => {
    return uniqueCatalogueRecipes.filter((recipe) => {
      // 1. Meal matching
      if (selectedMeal && recipe.mealType !== selectedMeal) return false;
      // 2. Diet matching
      if (!matchesDiet(recipe, selectedDiet)) return false;
      // 3. Region matching
      if (selectedRegion && selectedRegion !== 'all' && recipe.region !== selectedRegion) return false;
      return true;
    });
  }, [uniqueCatalogueRecipes, selectedMeal, selectedDiet, selectedRegion]);

  // Compute category compatibility with counts for Step 4
  const categoryCompatibility = useMemo(() => {
    const map = new Map<string, { count: number; isCompatible: boolean; reason?: string }>();

    CATEGORY_DEFINITIONS.forEach((cat) => {
      // Fish & seafood forbidden for veg & vegan
      if ((selectedDiet === 'veg' || selectedDiet === 'vegan') && cat.id === 'Fish & Seafood') {
        map.set(cat.id, {
          count: 0,
          isCompatible: false,
          reason: 'Forbidden for Vegetarian & Vegan'
        });
        return;
      }

      const matchingDishes = currentPool.filter((recipe) => matchesCategory(recipe, cat.id));
      const count = matchingDishes.length;

      map.set(cat.id, {
        count,
        isCompatible: count > 0,
        reason: count === 0 ? 'No matching dishes in this meal & region' : undefined
      });
    });

    return map;
  }, [CATEGORY_DEFINITIONS, selectedDiet, currentPool]);

  // Revalidate selectedCategory if selections change
  useEffect(() => {
    if (selectedCategory && selectedCategory !== 'all') {
      const comp = categoryCompatibility.get(selectedCategory);
      if (!comp || !comp.isCompatible) {
        // Incompatible now, fall back to 'all'
        setSelectedCategory('all');
      }
    }
  }, [categoryCompatibility, selectedCategory]);

  // Compute final matching recipes for Step 5
  const matchingRecipes = useMemo(() => {
    if (currentStep < 5) return [];

    return currentPool.filter((recipe) => {
      if (!selectedCategory || selectedCategory === 'all') return true;
      return matchesCategory(recipe, selectedCategory);
    });
  }, [currentStep, currentPool, selectedCategory]);

  // Can user continue from current step?
  const canContinue = useMemo(() => {
    if (currentStep === 1) return selectedMeal !== null;
    if (currentStep === 2) return selectedDiet !== null;
    if (currentStep === 3) return selectedRegion !== null;
    if (currentStep === 4) {
      if (!selectedCategory) return false;
      const comp = categoryCompatibility.get(selectedCategory);
      return comp ? comp.isCompatible : false;
    }
    return true;
  }, [currentStep, selectedMeal, selectedDiet, selectedRegion, selectedCategory, categoryCompatibility]);

  // Step 4 matching dish count
  const step4Count = useMemo(() => {
    if (!selectedCategory || selectedCategory === 'all') return currentPool.length;
    return categoryCompatibility.get(selectedCategory)?.count ?? 0;
  }, [selectedCategory, currentPool.length, categoryCompatibility]);

  // Handlers
  const handleContinue = () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1);
    } else if (currentStep === 4) {
      // Find My Recipes!
      setCurrentStep(5);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setSelectedMeal(null);
    setSelectedDiet(null);
    setSelectedRegion('all');
    setSelectedCategory('all');
    setCurrentStep(1);
  };

  // Helper to format string with counts
  const formatString = (template: string, count: number): string => {
    return template.replace('{count}', count.toString());
  };

  // Human-readable labels for summary tags
  const getMealLabel = (m: MealChoice | null) => {
    if (!m) return '';
    const found = MEAL_OPTIONS.find((o) => o.id === m);
    return found ? `${found.icon} ${found.label}` : m;
  };

  const getDietLabel = (d: DietChoice | null) => {
    if (!d) return '';
    const found = DIET_OPTIONS.find((o) => o.id === d);
    return found ? `${found.icon} ${found.title}` : d;
  };

  const getRegionLabel = (r: RegionChoice | null) => {
    if (!r) return '';
    const found = REGION_OPTIONS.find((o) => o.id === r);
    return found ? `${found.icon} ${found.name}` : r;
  };

  const getCategoryLabel = (c: string | null) => {
    if (!c) return '';
    const found = CATEGORY_DEFINITIONS.find((o) => o.id === c);
    return found ? `${found.icon} ${found.label}` : c;
  };

  return (
    <section
      id="recipe-selection-wizard"
      aria-label="Recipe Selection Wizard"
      className="bg-surface rounded-card border border-forest/15 shadow-mobile-card overflow-hidden transition-all duration-300"
    >
      {/* 1. Wizard Top Bar & Header */}
      <div className="bg-gradient-to-r from-cream-100 via-cream-50 to-cream-100 border-b border-forest/10 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-forest text-saffron flex items-center justify-center shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-saffron" />
              </span>
              <h2 className="text-base sm:text-lg md:text-xl font-black text-ink tracking-tight">
                {t('wizardTitle')}
              </h2>
            </div>
            <p className="text-xs text-ink-muted font-medium pl-8">
              {t('wizardSubtitle')}
            </p>
          </div>

          {/* Reset Filters Option */}
          {(selectedMeal !== null || selectedDiet !== null || currentStep > 1) && (
            <button
              onClick={handleReset}
              className="text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200/80 px-3 py-1.5 rounded-full flex items-center gap-1.5 active:scale-95 transition-all shrink-0"
              title={t('wizardReset')}
            >
              <RotateCcw className="w-3 h-3" />
              <span>{t('wizardReset')}</span>
            </button>
          )}
        </div>

        {/* 2. Step Progress Indicator & Tabs */}
        <div className="mt-4 pt-3 border-t border-forest/10 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-ink">
            <span className="text-forest font-extrabold flex items-center gap-1.5">
              <span>
                {currentStep <= 4
                  ? t('wizardStepIndicator').replace('{current}', currentStep.toString()).replace('{total}', '4')
                  : `${t('wizardFindRecipes')} (${matchingRecipes.length})`}
              </span>
            </span>

            <span className="text-[11px] font-semibold text-ink-muted">
              {currentStep === 1 && `1. ${t('wizardStep1Heading')}`}
              {currentStep === 2 && `2. ${t('wizardStep2Heading')}`}
              {currentStep === 3 && `3. ${t('wizardStep3Heading')}`}
              {currentStep === 4 && `4. ${t('wizardStep4Heading')}`}
              {currentStep === 5 && `5. ${matchingRecipes.length} ${t('resultsFound')}`}
            </span>
          </div>

          {/* Smooth Progress Bar */}
          <div className="w-full h-2 bg-cream-200/80 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-forest to-saffron transition-all duration-300 rounded-full"
              style={{
                width: `${currentStep === 5 ? 100 : ((currentStep - 1) / 4) * 100 + 25}%`
              }}
            />
          </div>

          {/* Clickable Step Pills for easy navigation */}
          <div className="grid grid-cols-4 gap-1.5 pt-1">
            {[
              { step: 1, label: selectedMeal ? getMealLabel(selectedMeal) : '1. Meal' },
              { step: 2, label: selectedDiet ? getDietLabel(selectedDiet) : '2. Diet' },
              { step: 3, label: selectedRegion ? getRegionLabel(selectedRegion) : '3. Region' },
              { step: 4, label: selectedCategory ? getCategoryLabel(selectedCategory) : '4. Dish' }
            ].map(({ step, label }) => {
              const isActive = currentStep === step;
              const isPassed = currentStep > step;
              return (
                <button
                  key={step}
                  onClick={() => {
                    // Only allow jumping back to a previous step or current step
                    if (step < currentStep || (step === 2 && selectedMeal) || (step === 3 && selectedDiet)) {
                      setCurrentStep(step);
                    }
                  }}
                  disabled={step > currentStep}
                  className={`py-1 px-1.5 rounded-app text-[10px] font-bold truncate transition-all text-center flex items-center justify-center gap-1 border ${
                    isActive
                      ? 'bg-forest text-white border-forest shadow-xs'
                      : isPassed
                      ? 'bg-cream-100 text-forest border-forest/20 hover:bg-cream-200'
                      : 'bg-cream-50 text-ink-subtle border-transparent cursor-not-allowed opacity-60'
                  }`}
                >
                  {isPassed && <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600 shrink-0" />}
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Wizard Step Body */}
      <div className="p-4 sm:p-6">
        {/* ================= STEP 1: CHOOSE YOUR MEAL ================= */}
        {currentStep === 1 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-black text-ink flex items-center gap-2">
                <span>{t('wizardStep1Heading')}</span>
              </h3>
              <p className="text-xs text-ink-muted">
                {t('wizardStep1Subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {MEAL_OPTIONS.map((meal) => {
                const isSelected = selectedMeal === meal.id;
                return (
                  <button
                    key={meal.id}
                    id={`wizard-meal-${meal.id}`}
                    onClick={() => setSelectedMeal(meal.id)}
                    className={`p-2.5 rounded-card border-2 text-left transition-all duration-200 flex flex-col justify-between relative active:scale-98 overflow-hidden group/card ${
                      isSelected
                        ? 'border-forest bg-forest/5 ring-2 ring-forest/20 shadow-xs'
                        : 'border-forest/15 bg-surface hover:border-forest/40 hover:bg-cream-50/50'
                    }`}
                  >
                    {/* Selected Checkmark Badge */}
                    {isSelected && (
                      <span className="absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full bg-forest text-white flex items-center justify-center shadow-md">
                        <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                      </span>
                    )}

                    {/* High-Quality Food Photograph */}
                    <div className="relative h-24 sm:h-28 w-full overflow-hidden rounded-xl mb-2 bg-cream-200">
                      <img
                        src={meal.imageUrl || meal.posterUrl}
                        alt={meal.altText}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
                      {meal.icon && (
                        <span className="absolute top-2 left-2 text-xl sm:text-2xl drop-shadow-md select-none pointer-events-none">
                          {meal.icon}
                        </span>
                      )}
                    </div>

                    <div className="space-y-0.5 px-0.5">
                      <h4 className="font-black text-xs sm:text-sm text-ink leading-tight">
                        {meal.label}
                      </h4>
                      <p className="text-[10px] text-ink-muted leading-tight font-medium">
                        {language === 'te' ? meal.tagTe : language === 'hi' ? meal.tagHi : meal.tag}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= STEP 2: CHOOSE YOUR FOOD PREFERENCE ================= */}
        {currentStep === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-black text-ink flex items-center gap-2">
                <span>{t('wizardStep2Heading')}</span>
              </h3>
              <p className="text-xs text-ink-muted">
                {t('wizardStep2Subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {DIET_OPTIONS.map((diet) => {
                const isSelected = selectedDiet === diet.id;
                return (
                  <button
                    key={diet.id}
                    id={`wizard-diet-${diet.id}`}
                    onClick={() => {
                      setSelectedDiet(diet.id);
                      // If user selects veg or vegan, clear seafood if it was selected
                      if ((diet.id === 'veg' || diet.id === 'vegan') && selectedCategory === 'Fish & Seafood') {
                        setSelectedCategory('all');
                      }
                    }}
                    className={`p-3 rounded-card border-2 text-left transition-all duration-200 flex flex-col justify-between relative active:scale-98 overflow-hidden group/card ${
                      isSelected
                        ? 'border-forest bg-forest/5 ring-2 ring-forest/20 shadow-xs'
                        : 'border-forest/15 bg-surface hover:border-forest/40 hover:bg-cream-50/50'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full bg-forest text-white flex items-center justify-center shadow-md">
                        <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                      </span>
                    )}

                    {/* High-Quality Food Photograph */}
                    <div className="relative h-28 sm:h-32 w-full overflow-hidden rounded-xl mb-2 bg-cream-200">
                      <img
                        src={diet.imageUrl || diet.posterUrl}
                        alt={diet.altText}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
                      {diet.icon && (
                        <span className="absolute top-2 left-2 text-xl sm:text-2xl drop-shadow-md select-none pointer-events-none">
                          {diet.icon}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1 px-0.5">
                      <div className="flex items-center justify-between">
                        <h4 className="font-black text-sm sm:text-base text-ink">
                          {diet.title}
                        </h4>
                        <span
                          className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                            diet.id === 'veg'
                              ? 'bg-emerald-100 text-emerald-800'
                              : diet.id === 'vegan'
                              ? 'bg-teal-100 text-teal-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {diet.id}
                        </span>
                      </div>

                      <p className="text-xs text-ink-muted font-medium leading-relaxed">
                        {diet.desc}
                      </p>
                      {diet.note && (
                        <p className="text-[10px] text-teal-800 font-semibold bg-teal-50 px-2 py-1 rounded-md border border-teal-200/60">
                          ℹ️ {diet.note}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= STEP 3: CHOOSE CUISINE REGION WITH LIVE FOOD COUNTS ================= */}
        {currentStep === 3 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="space-y-1">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-base sm:text-lg font-black text-ink flex items-center gap-2">
                  <span>{t('wizardStep3Heading')}</span>
                </h3>
                <span className="text-xs font-bold text-forest bg-forest/10 px-2.5 py-0.5 rounded-full">
                  🇮🇳 {uniqueCatalogueRecipes.length} Authentic Dishes
                </span>
              </div>
              <p className="text-xs text-ink-muted">
                {t('wizardStep3Subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {REGION_OPTIONS.map((region) => {
                const isSelected = selectedRegion === region.id;
                return (
                  <button
                    key={region.id}
                    id={`wizard-region-${region.id.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => setSelectedRegion(region.id)}
                    className={`p-3 rounded-card border-2 text-left transition-all duration-200 flex flex-col justify-between relative active:scale-98 overflow-hidden group/card ${
                      isSelected
                        ? 'border-forest bg-forest/5 ring-2 ring-forest/20 shadow-xs'
                        : 'border-forest/15 bg-surface hover:border-forest/40 hover:bg-cream-50/50'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full bg-forest text-white flex items-center justify-center shadow-md">
                        <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                      </span>
                    )}

                    {/* High-Quality Food Photograph */}
                    <div className="relative h-28 sm:h-32 w-full overflow-hidden rounded-xl mb-2 bg-cream-200">
                      <img
                        src={region.imageUrl || region.posterUrl}
                        alt={region.altText}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
                      {region.icon && (
                        <span className="absolute top-2 left-2 text-xl sm:text-2xl drop-shadow-md select-none pointer-events-none">
                          {region.icon}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1 px-0.5">
                      {/* Live Count Badge */}
                      <div className="flex items-center justify-between w-full">
                        <h4 className="font-black text-sm sm:text-base text-ink leading-tight">
                          {region.name}
                        </h4>

                        <span
                          className={`text-xs px-2.5 py-0.5 rounded-full font-black border transition-all ${
                            isSelected
                              ? 'bg-forest text-white border-forest shadow-xs'
                              : 'bg-forest/10 text-forest border-forest/20'
                          }`}
                        >
                          {formatString(t('wizardDishesCountBadge'), region.count)}
                        </span>
                      </div>

                      <p className="text-[11px] text-ink font-semibold line-clamp-1">
                        {region.highlight}
                      </p>
                      <div className="text-[10px] text-ink-muted bg-cream-100/90 px-2 py-0.5 rounded-md font-mono inline-block">
                        {region.states}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= STEP 4: CHOOSE DISH CATEGORY ================= */}
        {currentStep === 4 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="space-y-1">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-base sm:text-lg font-black text-ink flex items-center gap-2">
                  <span>{t('wizardStep4Heading')}</span>
                </h3>
                <span className="text-xs font-bold text-forest bg-forest/10 px-2.5 py-0.5 rounded-full">
                  {currentPool.length} {t('resultsFound')}
                </span>
              </div>
              <p className="text-xs text-ink-muted">
                {t('wizardStep4Subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {CATEGORY_DEFINITIONS.map((cat) => {
                const comp = categoryCompatibility.get(cat.id);
                const isCompatible = comp ? comp.isCompatible : false;
                const count = comp ? comp.count : 0;
                const isSelected = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    id={`wizard-category-${cat.id.toLowerCase().replace(/[\s&]+/g, '-')}`}
                    disabled={!isCompatible}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`p-2.5 rounded-card border-2 text-left transition-all duration-200 flex flex-col justify-between relative overflow-hidden group/card ${
                      !isCompatible
                        ? 'opacity-40 bg-cream-100/60 border-forest/10 cursor-not-allowed'
                        : isSelected
                        ? 'border-forest bg-forest/5 ring-2 ring-forest/20 shadow-xs active:scale-95'
                        : 'border-forest/15 bg-surface hover:border-forest/40 hover:bg-cream-50/50 active:scale-95'
                    }`}
                  >
                    {isSelected && isCompatible && (
                      <span className="absolute top-2.5 right-2.5 z-10 w-5 h-5 rounded-full bg-forest text-white flex items-center justify-center shadow-md">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                      </span>
                    )}

                    {/* High-Quality Food Photograph */}
                    <div className="relative h-20 sm:h-24 w-full overflow-hidden rounded-xl mb-2 bg-cream-200">
                      <img
                        src={cat.imageUrl || cat.posterUrl}
                        alt={cat.altText}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
                      {cat.icon && (
                        <span className="absolute top-2 left-2 text-lg sm:text-xl drop-shadow-md select-none pointer-events-none">
                          {cat.icon}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1 px-0.5">
                      <div className="flex items-center justify-between">
                        <h4 className="font-extrabold text-xs sm:text-sm text-ink leading-tight">
                          {cat.label}
                        </h4>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.2 rounded-full border ${
                            !isCompatible
                              ? 'bg-cream-200 text-ink-subtle border-transparent'
                              : isSelected
                              ? 'bg-forest text-white border-forest'
                              : 'bg-forest/10 text-forest border-forest/20'
                          }`}
                        >
                          {count}
                        </span>
                      </div>

                      {!isCompatible && (
                        <p className="text-[9px] text-ink-subtle pt-0.5 leading-tight">
                          {selectedDiet === 'vegan' && cat.id === 'Fish & Seafood'
                            ? 'Not Vegan'
                            : selectedDiet === 'veg' && cat.id === 'Fish & Seafood'
                            ? 'Not Vegetarian'
                            : '0 available'}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= STEP 5: SHOW MATCHING RECIPES ================= */}
        {currentStep === 5 && (
          <div className="space-y-5 animate-fadeIn">
            {/* Results Filter Summary & Adjust Bar */}
            <div className="bg-cream-100/90 rounded-card p-4 border border-forest/15 space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-forest uppercase tracking-wider">
                    {t('wizardDishesFoundSummary').replace('{count}', matchingRecipes.length.toString())}
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap pt-1">
                    <span className="text-xs font-bold bg-surface border border-forest/15 px-2.5 py-1 rounded-full text-ink">
                      {getMealLabel(selectedMeal)}
                    </span>
                    <span className="text-xs font-bold bg-surface border border-forest/15 px-2.5 py-1 rounded-full text-ink">
                      {getDietLabel(selectedDiet)}
                    </span>
                    <span className="text-xs font-bold bg-surface border border-forest/15 px-2.5 py-1 rounded-full text-ink">
                      {getRegionLabel(selectedRegion)}
                    </span>
                    <span className="text-xs font-bold bg-surface border border-forest/15 px-2.5 py-1 rounded-full text-ink">
                      {getCategoryLabel(selectedCategory)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentStep(4)}
                    className="text-xs font-bold text-forest hover:text-forest-dark bg-surface hover:bg-cream-200 border border-forest/20 px-3.5 py-1.5 rounded-full flex items-center gap-1.5 transition-all shadow-2xs"
                  >
                    <Filter className="w-3.5 h-3.5" />
                    <span>{t('wizardChangeFilters')}</span>
                  </button>

                  <button
                    onClick={handleReset}
                    className="text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 px-3 py-1.5 rounded-full flex items-center gap-1 transition-all"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{t('wizardReset')}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Recipes Grid or Friendly Empty State */}
            {matchingRecipes.length === 0 ? (
              <div className="p-8 rounded-card bg-cream-50 border-2 border-dashed border-forest/20 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 mx-auto flex items-center justify-center">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div className="space-y-1 max-w-md mx-auto">
                  <h4 className="font-black text-base text-ink">
                    {t('wizardNoResultsTitle')}
                  </h4>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {t('wizardNoResultsDesc')}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => setCurrentStep(4)}
                    className="px-4 py-2 rounded-full bg-forest text-white text-xs font-bold hover:bg-forest-light active:scale-95 transition-all shadow-xs"
                  >
                    {t('wizardChangeFilters')}
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-4 py-2 rounded-full bg-cream-200 text-ink text-xs font-bold hover:bg-cream-300 border border-forest/15 active:scale-95 transition-all"
                  >
                    {t('wizardReset')}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {matchingRecipes.map((recipe) => (
                  <RecipeCard
                    key={`wizard-${recipe.id}`}
                    recipe={recipe}
                    onSelect={onSelectRecipe}
                    onStartCookingDirect={onStartCooking}
                    isSaved={savedRecipeIds.has(recipe.id)}
                    onToggleSave={onToggleSave}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* 4. Wizard Step Navigation Footer (Steps 1 to 4) */}
        {currentStep <= 4 && (
          <div className="pt-6 border-t border-forest/10 flex items-center justify-between gap-3">
            {/* Back Button */}
            {currentStep > 1 ? (
              <button
                id="wizard-btn-back"
                onClick={handleBack}
                className="px-4 sm:px-5 py-2.5 rounded-full bg-cream-100 hover:bg-cream-200 text-ink font-extrabold text-xs sm:text-sm flex items-center gap-2 border border-forest/15 active:scale-95 transition-all"
              >
                <ArrowLeft className="w-4 h-4 text-ink-muted" />
                <span>{t('wizardBack')}</span>
              </button>
            ) : (
              <div /> // Spacer
            )}

            {/* Continue or Find My Recipes Button */}
            <div className="flex items-center gap-2">
              <button
                id={currentStep === 4 ? 'wizard-btn-find-recipes' : 'wizard-btn-continue'}
                onClick={handleContinue}
                disabled={!canContinue}
                className={`px-6 sm:px-8 py-3 rounded-full font-black text-xs sm:text-sm flex items-center gap-2 transition-all ${
                  canContinue
                    ? currentStep === 4
                      ? 'bg-gradient-to-r from-saffron to-saffron-dark text-white shadow-mobile-cta hover:opacity-95 active:scale-95 ring-2 ring-saffron/30'
                      : 'bg-forest hover:bg-forest-light text-white shadow-xs active:scale-95'
                    : 'bg-cream-200 text-ink-subtle border border-forest/10 cursor-not-allowed opacity-60'
                }`}
              >
                <span>{currentStep === 4 ? `${t('wizardFindRecipes')} (${step4Count})` : t('wizardContinue')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
