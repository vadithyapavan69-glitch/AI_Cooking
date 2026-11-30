import {
  GenerateRecipesResponse,
  AnalyzeImageResponse,
  AnalyzeFridgeImageResponse,
  SupportedLanguage,
  DietaryPreference,
  MealType,
  Review,
  RecipeRatingSummary,
  CommunityRecipeSummary,
  Recipe,
  WeeklyMealPlan,
  NutritionAnalysis
} from '../types/recipe.js';
import { filterCatalogue, recommendByPantry, INDIAN_CATALOGUE_RECIPES } from '../data/indianCatalogue.js';
import { buildLocalWeeklyMealPlan } from './mealPlanStorage.js';
import { estimateRecipeNutrition } from './nutritionService.js';

// Resolve base API URL (supports Vite proxy in browser and direct backend URL in Capacitor Android)
const getApiBaseUrl = (): string => {
  // If explicitly specified in environment, use that
  const envUrl = (import.meta as any).env?.VITE_API_BASE_URL;
  if (envUrl) {
    return envUrl;
  }

  // If running inside Capacitor Native Android (origin is capacitor://localhost or localhost with custom scheme)
  const isCapacitor =
    typeof window !== 'undefined' &&
    ((window as any).Capacitor?.isNativePlatform?.() ||
      window.location.protocol === 'capacitor:');

  if (isCapacitor) {
    // 10.0.2.2 is Android emulator's loopback to host PC localhost:5000
    return 'http://10.0.2.2:5000/api';
  }

  // Default browser: relative /api via Vite dev proxy
  return '/api';
};

const BASE_URL = getApiBaseUrl();

export interface HealthCheckResponse {
  status: string;
  service: string;
  geminiConfigured: boolean;
  mode: 'live' | 'demo';
  timestamp: string;
}

export async function checkBackendHealth(): Promise<HealthCheckResponse> {
  try {
    const res = await fetch(`${BASE_URL}/health`, {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) {
      throw new Error(`HTTP error ${res.status}`);
    }
    return await res.json();
  } catch (err: any) {
    console.warn('[API] Health check failed, operating in offline/demo mode:', err?.message);
    return {
      status: 'offline',
      service: 'AI MANTRA API (Offline Fallback)',
      geminiConfigured: false,
      mode: 'demo',
      timestamp: new Date().toISOString()
    };
  }
}

export async function fetchGeneratedRecipes(params: {
  ingredients: string[];
  language?: SupportedLanguage;
  dietaryPreference?: DietaryPreference;
  mealType?: MealType;
  servings?: number;
  availableOnly?: boolean;
  allergies?: string;
  equipment?: string[];
}): Promise<GenerateRecipesResponse> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const res = await fetch(`${BASE_URL}/recipes/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(params),
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && data.recipes && data.recipes.length > 0) {
        return data;
      }
    }
  } catch (err: any) {
    console.warn('[API fetchGeneratedRecipes] Network/Backend failed, falling back to local Indian catalogue:', err?.message);
  }

  // Guaranteed reliable fallback: Match against 107 authentic recipes in local catalogue
  const pantryMatches = recommendByPantry(params.ingredients, {
    dietaryPreference: params.dietaryPreference === 'all' ? undefined : (params.dietaryPreference as any),
    mealType: params.mealType === 'all' ? undefined : params.mealType,
    limit: 6
  });

  const recipes = pantryMatches.map((m) => m.recipe);

  return {
    success: true,
    recipes: recipes.length > 0 ? recipes : INDIAN_CATALOGUE_RECIPES.slice(0, 4),
    isDemo: true,
    source: 'demo',
    message: 'Displaying authentic recipes matched from our local Indian kitchen catalogue.'
  };
}

// FEATURE 1: Smart Fridge AI Image Analysis
export async function uploadAndAnalyzeFridgeImage(
  fileOrBase64: File | string,
  mimeType: string = 'image/jpeg'
): Promise<AnalyzeFridgeImageResponse> {
  try {
    let res: Response;

    if (typeof fileOrBase64 === 'string') {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      res = await fetch(`${BASE_URL}/fridge/analyze-image`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          imageBase64: fileOrBase64,
          mimeType
        }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
    } else {
      const formData = new FormData();
      formData.append('image', fileOrBase64);
      res = await fetch(`${BASE_URL}/fridge/analyze-image`, {
        method: 'POST',
        body: formData
      });
    }

    if (res.ok) {
      return await res.json();
    }
  } catch (err: any) {
    console.warn('[API uploadAndAnalyzeFridgeImage] Fallback to offline essentials:', err?.message);
  }

  // Offline / Demo fallback
  return {
    success: true,
    detectedIngredients: [
      { name: 'Fresh Milk', category: 'Dairy', quantity: '1 litre', confidence: 'high', expiryDate: null },
      { name: 'Eggs', category: 'Meat and seafood', quantity: '6 pcs', confidence: 'high', expiryDate: null },
      { name: 'Tomatoes', category: 'Vegetables', quantity: '500g', confidence: 'high', expiryDate: null },
      { name: 'Green Chillies', category: 'Vegetables', quantity: '100g', confidence: 'medium', expiryDate: null },
      { name: 'Coriander', category: 'Vegetables', quantity: '1 bunch', confidence: 'medium', expiryDate: null }
    ],
    isDemo: true,
    message: 'Operating in offline mode. Please enter expiry dates manually.'
  };
}

// FEATURE 2: Recipe Nutrition Analysis
export async function fetchRecipeNutrition(
  recipe: Partial<Recipe>,
  servings?: number
): Promise<NutritionAnalysis> {
  try {
    const res = await fetch(`${BASE_URL}/nutrition/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({ recipe, servings })
    });

    if (res.ok) {
      const data = await res.json();
      if (data?.analysis) return data.analysis;
    }
  } catch (err) {
    console.warn('[API fetchRecipeNutrition] Fallback to client nutrition engine:', err);
  }

  return estimateRecipeNutrition(recipe, servings);
}

// FEATURE 3: Weekly AI Meal Plan Generation
export async function fetchWeeklyMealPlan(params: {
  dietaryPreference?: 'veg' | 'non-veg' | 'mixed';
  dailyBudget?: number;
  exclusions?: string[];
  language?: SupportedLanguage;
  servings?: number;
}): Promise<WeeklyMealPlan> {
  try {
    const res = await fetch(`${BASE_URL}/meal-plan/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(params)
    });

    if (res.ok) {
      const data = await res.json();
      if (data?.mealPlan) return data.mealPlan;
    }
  } catch (err) {
    console.warn('[API fetchWeeklyMealPlan] Fallback to local meal plan generator:', err);
  }

  return buildLocalWeeklyMealPlan(params);
}

// Fetch Alternative Meals for a Meal Slot
export async function fetchMealAlternatives(
  currentRecipeId: string,
  slot: string,
  dietaryPreference: string = 'mixed',
  exclusions: string[] = []
): Promise<Recipe[]> {
  try {
    const excl = exclusions.join(',');
    const url = `${BASE_URL}/meal-plan/alternatives?currentRecipeId=${encodeURIComponent(currentRecipeId)}&slot=${encodeURIComponent(slot)}&dietaryPreference=${encodeURIComponent(dietaryPreference)}&exclusions=${encodeURIComponent(excl)}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });

    if (res.ok) {
      const data = await res.json();
      if (data?.alternatives) return data.alternatives;
    }
  } catch (err) {
    console.warn('[API fetchMealAlternatives] Fallback to catalogue:', err);
  }

  return INDIAN_CATALOGUE_RECIPES.filter((r) => r.id !== currentRecipeId).slice(0, 5);
}


export async function uploadAndAnalyzeImage(
  fileOrBase64: File | string,
  mimeType: string = 'image/jpeg'
): Promise<AnalyzeImageResponse> {
  try {
    let res: Response;

    if (typeof fileOrBase64 === 'string') {
      // Base64 payload
      res = await fetch(`${BASE_URL}/ingredients/analyze-image`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          imageBase64: fileOrBase64,
          mimeType
        })
      });
    } else {
      // Multipart File payload
      const formData = new FormData();
      formData.append('image', fileOrBase64);
      res = await fetch(`${BASE_URL}/ingredients/analyze-image`, {
        method: 'POST',
        body: formData
      });
    }

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || `Image analysis failed with status ${res.status}`);
    }

    return await res.json();
  } catch (err: any) {
    console.error('[API uploadAndAnalyzeImage] Error:', err);
    throw err;
  }
}

export async function fetchCommunityRecipes(
  sort: 'top-rated' | 'most-reviewed' | 'recent' = 'top-rated',
  language?: SupportedLanguage
): Promise<{ success: boolean; sort: string; language?: string; recipes: CommunityRecipeSummary[] }> {
  try {
    const langQuery = language ? `&language=${encodeURIComponent(language)}` : '';
    const res = await fetch(`${BASE_URL}/community/top-rated?sort=${sort}${langQuery}`, {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch community recipes (status ${res.status})`);
    }

    return await res.json();
  } catch (err: any) {
    console.warn('[API fetchCommunityRecipes] Failed:', err?.message);
    return { success: false, sort, recipes: [] };
  }
}

export async function fetchRecipeReviews(
  recipeId: string,
  userId?: string
): Promise<{
  success: boolean;
  summary: RecipeRatingSummary;
  reviews: Review[];
  userReview: Review | null;
}> {
  try {
    const userQuery = userId ? `?userId=${encodeURIComponent(userId)}` : '';
    const res = await fetch(`${BASE_URL}/reviews/recipe/${encodeURIComponent(recipeId)}${userQuery}`, {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch reviews (status ${res.status})`);
    }

    return await res.json();
  } catch (err: any) {
    console.warn('[API fetchRecipeReviews] Failed:', err?.message);
    return {
      success: false,
      summary: {
        recipeId,
        averageRating: 0,
        totalRatings: 0,
        reviewCount: 0,
        bayesianScore: 0
      },
      reviews: [],
      userReview: null
    };
  }
}

export async function submitRecipeReview(data: {
  recipeId: string;
  recipeName?: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
}): Promise<{ success: boolean; review: Review; summary: RecipeRatingSummary; message?: string }> {
  const res = await fetch(`${BASE_URL}/reviews`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(data)
  });

  const body = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(body.message || `Failed to submit review (${res.status})`);
  }

  return body;
}

export async function updateRecipeReview(
  reviewId: string,
  data: {
    userId: string;
    rating?: number;
    comment?: string;
    userName?: string;
  }
): Promise<{ success: boolean; review: Review; summary: RecipeRatingSummary; message?: string }> {
  const res = await fetch(`${BASE_URL}/reviews/${encodeURIComponent(reviewId)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(data)
  });

  const body = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(body.message || `Failed to update review (${res.status})`);
  }

  return body;
}

export async function deleteRecipeReview(
  reviewId: string,
  userId: string
): Promise<{ success: boolean; recipeId: string; summary: RecipeRatingSummary; message?: string }> {
  const res = await fetch(`${BASE_URL}/reviews/${encodeURIComponent(reviewId)}?userId=${encodeURIComponent(userId)}`, {
    method: 'DELETE',
    headers: { Accept: 'application/json' }
  });

  const body = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(body.message || `Failed to delete review (${res.status})`);
  }

  return body;
}

export async function translateText(
  text: string,
  targetLanguage: SupportedLanguage
): Promise<string> {
  if (!text || targetLanguage === 'en') return text;
  try {
    const res = await fetch(`${BASE_URL}/translate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({ text, targetLanguage })
    });
    if (!res.ok) {
      throw new Error(`Translation endpoint error (${res.status})`);
    }
    const data = await res.json();
    return data.translatedText || text;
  } catch (err: any) {
    console.warn('[API translateText] Fallback to original text:', err?.message);
    return text;
  }
}

export async function translateBatch(
  texts: string[],
  targetLanguage: SupportedLanguage
): Promise<string[]> {
  if (!texts || texts.length === 0 || targetLanguage === 'en') return texts;
  try {
    const res = await fetch(`${BASE_URL}/translate/batch`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({ texts, targetLanguage })
    });
    if (!res.ok) {
      throw new Error(`Batch translation endpoint error (${res.status})`);
    }
    const data = await res.json();
    return data.translations || texts;
  } catch (err: any) {
    console.warn('[API translateBatch] Fallback to original texts:', err?.message);
    return texts;
  }
}

export async function translateRecipeApi(
  recipe: Recipe,
  targetLanguage: SupportedLanguage
): Promise<Recipe> {
  if (!recipe || targetLanguage === 'en') return recipe;
  try {
    const res = await fetch(`${BASE_URL}/translate/recipe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({ recipe, targetLanguage })
    });
    if (!res.ok) {
      throw new Error(`Recipe translation endpoint error (${res.status})`);
    }
    const data = await res.json();
    return data.recipe || recipe;
  } catch (err: any) {
    console.warn('[API translateRecipeApi] Fallback to client recipe localization:', err?.message);
    return recipe;
  }
}

export async function fetchCatalogueRecipes(params?: {
  search?: string;
  region?: string;
  category?: string;
  dietaryType?: string;
  dietPreference?: string;
  mealType?: string;
  ingredients?: string[];
  limit?: number;
}): Promise<{ success: boolean; total: number; count: number; recipes: Recipe[] }> {
  try {
    const searchParams = new URLSearchParams();
    if (params?.search) searchParams.set('search', params.search);
    if (params?.region && params.region !== 'all') searchParams.set('region', params.region);
    if (params?.category && params.category !== 'all') searchParams.set('category', params.category);
    if (params?.dietaryType && params.dietaryType !== 'all') searchParams.set('dietaryType', params.dietaryType);
    if (params?.dietPreference && params.dietPreference !== 'all') searchParams.set('dietPreference', params.dietPreference);
    if (params?.mealType && params.mealType !== 'all') searchParams.set('mealType', params.mealType);
    if (params?.limit) searchParams.set('limit', String(params.limit));
    if (params?.ingredients && params.ingredients.length > 0) {
      searchParams.set('ingredients', params.ingredients.join(','));
    }

    const res = await fetch(`${BASE_URL}/catalogue?${searchParams.toString()}`, {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });

    if (!res.ok) {
      throw new Error(`Catalogue API returned ${res.status}`);
    }

    return await res.json();
  } catch (err: any) {
    console.warn('[API fetchCatalogueRecipes] Operating in offline mode with local Indian catalogue:', err?.message);
    // Offline local fallback using bundled 106 recipes
    if (params?.ingredients && params.ingredients.length > 0) {
      const pantryResults = recommendByPantry(params.ingredients, {
        dietaryPreference: params.dietaryType || params.dietPreference,
        mealType: params.mealType,
        limit: params.limit
      });
      const recipes = pantryResults.map((p) => p.recipe);
      return {
        success: true,
        total: recipes.length,
        count: recipes.length,
        recipes
      };
    }

    const filtered = filterCatalogue({
      search: params?.search,
      region: params?.region,
      category: params?.category,
      dietaryType: params?.dietaryType as any,
      dietPreference: params?.dietPreference,
      mealType: params?.mealType
    });

    const limit = params?.limit || filtered.length;
    const recipes = filtered.slice(0, limit);

    return {
      success: true,
      total: filtered.length,
      count: recipes.length,
      recipes
    };
  }
}

