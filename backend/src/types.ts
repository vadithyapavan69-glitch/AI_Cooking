export type SupportedLanguage = 'en' | 'te' | 'hi';

export type DietaryPreference = 'all' | 'veg' | 'non-veg' | 'quick' | 'healthy';

export type MealType = 'all' | 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface IngredientItem {
  name: string;
  nameTe?: string;
  nameHi?: string;
  descriptionTe?: string;
  descriptionHi?: string;
  quantity: string;
  quantityTe?: string;
  quantityHi?: string;
  unit?: string;
  isAvailable: boolean;
}

export interface CookingSubStep {
  subStepNumber: string; // e.g. '1.1', '1.2'
  title: string;
  titleTe?: string;
  titleHi?: string;
  instruction: string;
  instructionTe?: string;
  instructionHi?: string;
  visualAction: string;
  visualDescription?: string;
  visualDescriptionTe?: string;
  visualDescriptionHi?: string;
  animationDuration?: number;
  videoUrl?: string;
  videoPoster?: string;
  videoSource?: string;
  videoAttribution?: string;
}

export interface CookingStep {
  stepNumber: number;
  instruction: string;
  instructionTe?: string;
  instructionHi?: string;
  durationSeconds: number; // 0 if untimed manual action
  isTimed: boolean;
  heatLevel?: 'low' | 'medium' | 'high' | 'simmer' | 'off' | string;
  ingredientsUsed?: string[];
  tips?: string;
  tipsTe?: string;
  tipsHi?: string;
  actionType?: 'prep' | 'cook' | 'stir' | 'boil' | 'fry' | 'bake' | 'simmer' | 'serve';
  visualAction?: string;
  visualScene?: string;
  visualAssets?: string[];
  subSteps?: CookingSubStep[];
  animationDuration?: number;
  visualDescription?: string;
  visualDescriptionTe?: string;
  visualDescriptionHi?: string;
  videoUrl?: string;
  videoPoster?: string;
  videoSource?: string;
  videoAttribution?: string;
}

export interface RecipeRatingSummary {
  recipeId: string;
  averageRating: number;
  totalRatings: number;
  reviewCount: number;
  bayesianScore: number;
}

export interface ImageSourceInfo {
  source: string;
  originalUrl?: string;
  photographer?: string;
  license?: string;
  altText?: string;
}

export interface VideoSourceInfo {
  source: 'youtube' | 'direct' | 'wikimedia' | 'pexels' | 'local' | string;
  url: string;
  posterUrl?: string;
  title?: string;
  attribution?: string;
  license?: string;
  embedUrl?: string;
  durationSeconds?: number;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  imageSource?: ImageSourceInfo;
  videoUrl?: string;
  videoPoster?: string;
  videoSource?: VideoSourceInfo;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  totalTimeMinutes: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  cuisine: string;
  dietaryType: 'veg' | 'non-veg';
  nameTe?: string;
  nameHi?: string;
  descriptionTe?: string;
  descriptionHi?: string;
  region?: 'South Indian' | 'North Indian' | 'East & Northeast' | 'West Indian' | string;
  state?: string;
  category?: 'Rice & Biryani' | 'Curry & Dal' | 'Breakfast & Tiffin' | 'Bread & Roti' | 'Snacks & Street Food' | 'Sweets & Desserts' | 'Chutney & Pickles' | 'Seafood' | string;
  dietPreference?: 'veg' | 'vegan' | 'egg' | 'chicken' | 'mutton' | 'fish' | 'non-veg';
  mealType?: MealType;
  tags?: string[];
  availableIngredients: string[];
  missingIngredients: string[];
  ingredients: IngredientItem[];
  equipment: string[];
  steps: CookingStep[];
  safetyNotes?: string;
  safetyNotesTe?: string;
  safetyNotesHi?: string;
  language: SupportedLanguage;
  isDemo?: boolean;
  savedAt?: string;
  ratingSummary?: RecipeRatingSummary;
}

export interface GenerateRecipesRequest {
  ingredients: string[];
  language?: SupportedLanguage;
  dietaryPreference?: DietaryPreference;
  mealType?: MealType;
  servings?: number;
  availableOnly?: boolean;
}

export interface GenerateRecipesResponse {
  success: boolean;
  recipes: Recipe[];
  isDemo: boolean;
  source: 'gemini' | 'demo';
  message?: string;
}

export interface AnalyzeImageResponse {
  success: boolean;
  detectedIngredients: string[];
  confidence: 'high' | 'medium' | 'low';
  isDemo: boolean;
  message?: string;
}

export interface TranslationRequest {
  text: string;
  targetLanguage: SupportedLanguage;
}

export interface TranslationResponse {
  success: boolean;
  translatedText: string;
  language: SupportedLanguage;
}

export interface Review {
  id: string;
  recipeId: string;
  recipeName: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
  isDemo?: boolean;
}

export interface RecipeRatingSummary {
  recipeId: string;
  averageRating: number;
  totalRatings: number;
  reviewCount: number;
  bayesianScore: number;
}

export interface CommunityRecipeSummary {
  recipe: Recipe;
  ratingSummary: RecipeRatingSummary;
  isDemo: boolean;
}

// ==========================================
// FEATURE 1: SMART FRIDGE AI TYPES
// ==========================================
export type IngredientCategory =
  | 'Vegetables'
  | 'Fruits'
  | 'Dairy'
  | 'Grains'
  | 'Spices'
  | 'Meat and seafood'
  | 'Other';

export type ExpiryStatus = 'fresh' | 'expiring_soon' | 'expired' | 'unset';

export interface FridgeItem {
  id: string;
  name: string;
  category: IngredientCategory;
  quantity: string;
  addedAt: string;
  expiryDate: string; // YYYY-MM-DD or empty string
  confidence?: 'high' | 'medium' | 'low';
  imageUrl?: string;
  notes?: string;
}

export interface AnalyzeFridgeImageResponse {
  success: boolean;
  detectedIngredients: Array<{
    name: string;
    category: IngredientCategory;
    quantity?: string;
    confidence: 'high' | 'medium' | 'low';
    expiryDate: string | null;
  }>;
  isDemo: boolean;
  message?: string;
}

// ==========================================
// FEATURE 2: AI NUTRITION ANALYZER TYPES
// ==========================================
export interface MacroNutrition {
  calories: number; // kcal
  protein: number; // grams
  carbs: number; // grams
  fat: number; // grams
  fibre: number; // grams
  sugar: number; // grams
}

export interface HealthierAlternative {
  originalIngredient: string;
  alternativeIngredient: string;
  benefit: string;
  calorieImpact: string;
}

export interface NutritionAnalysis {
  recipeId: string;
  recipeName: string;
  servings: number;
  perServing: MacroNutrition;
  total: MacroNutrition;
  healthScore: number; // 1-100
  calorieBreakdown: {
    proteinPercent: number;
    carbsPercent: number;
    fatPercent: number;
  };
  healthierAlternatives: HealthierAlternative[];
  assumptions: string[];
}

export interface AnalyzeNutritionRequest {
  recipe?: Partial<Recipe>;
  recipeId?: string;
  recipeName?: string;
  ingredients?: Array<{ name: string; quantity?: string }>;
  servings?: number;
}

// ==========================================
// FEATURE 3: WEEKLY AI MEAL PLANNER TYPES
// ==========================================
export interface MealSlot {
  slot: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  recipe: Recipe;
  estimatedCalories: number;
  estimatedProtein: number;
  estimatedCost: number; // in ₹
}

export interface DayPlan {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  dayShort: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  meals: MealSlot[];
  dailyCalories: number;
  dailyProtein: number;
  dailyCost: number;
}

export interface WeeklyMealPlan {
  id: string;
  createdAt: string;
  dietaryPreference: 'veg' | 'non-veg' | 'mixed';
  dailyBudget: number; // in ₹
  exclusions: string[];
  days: DayPlan[];
  weeklyTotalCost: number;
  averageDailyCalories: number;
  averageDailyProtein: number;
  isDemo?: boolean;
}

export interface GenerateMealPlanRequest {
  dietaryPreference?: 'veg' | 'non-veg' | 'mixed';
  dailyBudget?: number;
  exclusions?: string[];
  language?: SupportedLanguage;
  servings?: number;
}

// ==========================================
// FEATURE 4: SMART GROCERY ASSISTANT TYPES
// ==========================================
export interface GroceryItem {
  id: string;
  name: string;
  category: IngredientCategory;
  quantity: string;
  numericQuantity?: number;
  unit?: string;
  estimatedPrice: number; // in ₹
  isPurchased: boolean;
  recipeSources?: string[];
  addedAt: string;
  isCustom?: boolean;
}

export interface GroceryList {
  items: GroceryItem[];
  updatedAt: string;
}

