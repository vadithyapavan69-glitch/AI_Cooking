import fs from 'fs';
import path from 'path';
import { Recipe } from './types.js';
import { DEMO_RECIPES_EN, DEMO_RECIPES_TE, DEMO_RECIPES_HI } from './demoData.js';
import { INDIAN_CATALOGUE_RECIPES, CATALOGUE_REVIEWS } from './catalogueData.js';

export interface Review {
  id: string;
  recipeId: string;
  recipeName: string;
  userId: string;
  userName: string;
  rating: number; // 1-5 integer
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

const DATA_DIR = path.resolve(process.cwd(), 'data');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');
const COMMUNITY_RECIPES_FILE = path.join(DATA_DIR, 'community_recipes.json');

function sanitizeText(input: string): string {
  return input
    .replace(/<[^>]*>/g, '') // remove HTML tags
    .trim();
}

class ReviewStore {
  private reviews: Review[] = [];
  private communityRecipes: Recipe[] = [];
  private isLoaded = false;

  constructor() {
    this.ensureDataFiles();
  }

  private ensureDataFiles() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    this.loadFromDisk();
  }

  private loadFromDisk() {
    try {
      if (fs.existsSync(REVIEWS_FILE)) {
        const raw = fs.readFileSync(REVIEWS_FILE, 'utf-8');
        this.reviews = JSON.parse(raw);
      } else {
        this.reviews = [];
      }

      // Seed with initial catalogue reviews if missing
      for (const catRev of (CATALOGUE_REVIEWS || [])) {
        if (!this.reviews.some((r) => r.id === catRev.id)) {
          this.reviews.push(catRev);
        }
      }
      this.saveReviewsToDisk();

      if (fs.existsSync(COMMUNITY_RECIPES_FILE)) {
        const raw = fs.readFileSync(COMMUNITY_RECIPES_FILE, 'utf-8');
        this.communityRecipes = JSON.parse(raw);
      } else {
        this.communityRecipes = [];
      }

      // Seed with Indian Food Catalogue (106 recipes) if missing
      for (const catRecipe of (INDIAN_CATALOGUE_RECIPES || [])) {
        if (!this.communityRecipes.some((r) => r.id === catRecipe.id)) {
          this.communityRecipes.push({ ...catRecipe, isDemo: true });
        }
      }

      // Seed with initial demo community recipes for all supported languages if missing
      const allDemos = [
        ...(DEMO_RECIPES_EN || []),
        ...(DEMO_RECIPES_TE || []),
        ...(DEMO_RECIPES_HI || [])
      ];

      for (const demo of allDemos) {
        if (!this.communityRecipes.some((r) => r.id === demo.id)) {
          this.communityRecipes.push({ ...demo, isDemo: true });
        }
      }
      this.saveRecipesToDisk();

      this.isLoaded = true;
      console.log(`[ReviewStore] Initialized. Loaded ${this.reviews.length} reviews and ${this.communityRecipes.length} community recipes (including ${INDIAN_CATALOGUE_RECIPES.length} Indian Catalogue recipes).`);
    } catch (err) {
      console.error('[ReviewStore] Error loading data files:', err);
      this.reviews = [];
      this.communityRecipes = [];
    }
  }

  private saveReviewsToDisk() {
    try {
      const tempPath = `${REVIEWS_FILE}.tmp`;
      fs.writeFileSync(tempPath, JSON.stringify(this.reviews, null, 2), 'utf-8');
      fs.renameSync(tempPath, REVIEWS_FILE);
    } catch (err) {
      console.error('[ReviewStore] Failed to write reviews to disk:', err);
    }
  }

  private saveRecipesToDisk() {
    try {
      const tempPath = `${COMMUNITY_RECIPES_FILE}.tmp`;
      fs.writeFileSync(tempPath, JSON.stringify(this.communityRecipes, null, 2), 'utf-8');
      fs.renameSync(tempPath, COMMUNITY_RECIPES_FILE);
    } catch (err) {
      console.error('[ReviewStore] Failed to write community recipes to disk:', err);
    }
  }

  public getReviewsForRecipe(recipeId: string): Review[] {
    return this.reviews
      .filter((r) => r.recipeId === recipeId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public getRatingSummary(recipeId: string): RecipeRatingSummary {
    const recipeReviews = this.reviews.filter((r) => r.recipeId === recipeId);
    const totalRatings = recipeReviews.length;

    if (totalRatings === 0) {
      return {
        recipeId,
        averageRating: 0,
        totalRatings: 0,
        reviewCount: 0,
        bayesianScore: 0
      };
    }

    const sum = recipeReviews.reduce((acc, r) => acc + r.rating, 0);
    const averageRating = Number((sum / totalRatings).toFixed(1));

    // Calculate overall average across all reviews as Bayesian prior
    const allReviewsSum = this.reviews.reduce((acc, r) => acc + r.rating, 0);
    const priorAverage = this.reviews.length > 0 ? allReviewsSum / this.reviews.length : 4.0;
    const minThreshold = 2; // m = minimum review weight threshold

    // Bayesian weighted score formula: (v / (v + m)) * R + (m / (v + m)) * C
    const bayesianScore = Number(
      (((totalRatings / (totalRatings + minThreshold)) * averageRating) +
        ((minThreshold / (totalRatings + minThreshold)) * priorAverage)).toFixed(2)
    );

    return {
      recipeId,
      averageRating,
      totalRatings,
      reviewCount: totalRatings,
      bayesianScore
    };
  }

  public addReview(params: {
    recipeId: string;
    recipeName?: string;
    userId: string;
    userName: string;
    rating: number;
    comment: string;
  }): { review: Review; summary: RecipeRatingSummary } {
    // Sanitize input
    const rating = Math.min(5, Math.max(1, Math.round(Number(params.rating))));
    const comment = sanitizeText(params.comment);
    const userName = sanitizeText(params.userName) || 'Home Cook';
    const userId = sanitizeText(params.userId);
    const recipeId = sanitizeText(params.recipeId);
    const recipeName = sanitizeText(params.recipeName || 'Recipe');

    if (!userId) {
      throw new Error('Device or User ID is required.');
    }
    if (!recipeId) {
      throw new Error('Recipe ID is required.');
    }
    if (!comment || comment.length < 3) {
      throw new Error('Review comment must be at least 3 characters long.');
    }
    if (comment.length > 1000) {
      throw new Error('Review comment must be under 1000 characters.');
    }

    // Check for existing review from this user for this recipe
    const existingIndex = this.reviews.findIndex(
      (r) => r.recipeId === recipeId && r.userId === userId
    );

    if (existingIndex >= 0) {
      throw new Error('You have already reviewed this recipe. Please edit your existing review instead.');
    }

    const newReview: Review = {
      id: `rev-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      recipeId,
      recipeName,
      userId,
      userName,
      rating,
      comment,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDemo: false
    };

    this.reviews.push(newReview);
    this.saveReviewsToDisk();

    return {
      review: newReview,
      summary: this.getRatingSummary(recipeId)
    };
  }

  public updateReview(params: {
    reviewId: string;
    userId: string;
    rating?: number;
    comment?: string;
    userName?: string;
  }): { review: Review; summary: RecipeRatingSummary } {
    const reviewIndex = this.reviews.findIndex((r) => r.id === params.reviewId);

    if (reviewIndex === -1) {
      throw new Error('Review not found.');
    }

    const review = this.reviews[reviewIndex];

    if (review.isDemo) {
      throw new Error('Demo sample reviews cannot be edited.');
    }

    if (review.userId !== params.userId) {
      throw new Error('You can only edit your own reviews.');
    }

    if (params.rating !== undefined) {
      review.rating = Math.min(5, Math.max(1, Math.round(Number(params.rating))));
    }

    if (params.comment !== undefined) {
      const sanitized = sanitizeText(params.comment);
      if (sanitized.length < 3) {
        throw new Error('Review comment must be at least 3 characters long.');
      }
      if (sanitized.length > 1000) {
        throw new Error('Review comment must be under 1000 characters.');
      }
      review.comment = sanitized;
    }

    if (params.userName !== undefined) {
      review.userName = sanitizeText(params.userName) || review.userName;
    }

    review.updatedAt = new Date().toISOString();
    this.reviews[reviewIndex] = review;
    this.saveReviewsToDisk();

    return {
      review,
      summary: this.getRatingSummary(review.recipeId)
    };
  }

  public deleteReview(params: {
    reviewId: string;
    userId: string;
  }): { success: boolean; recipeId: string; summary: RecipeRatingSummary } {
    const reviewIndex = this.reviews.findIndex((r) => r.id === params.reviewId);

    if (reviewIndex === -1) {
      throw new Error('Review not found.');
    }

    const review = this.reviews[reviewIndex];

    if (review.isDemo) {
      throw new Error('Demo sample reviews cannot be deleted.');
    }

    if (review.userId !== params.userId) {
      throw new Error('You can only delete your own reviews.');
    }

    const recipeId = review.recipeId;
    this.reviews.splice(reviewIndex, 1);
    this.saveReviewsToDisk();

    return {
      success: true,
      recipeId,
      summary: this.getRatingSummary(recipeId)
    };
  }

  public getCommunityRecipes(
    sort: 'top-rated' | 'most-reviewed' | 'recent' = 'top-rated',
    language?: string
  ): CommunityRecipeSummary[] {
    let list = this.communityRecipes;

    if (language && (language === 'te' || language === 'hi' || language === 'en')) {
      const matches = list.filter((r) => r.language === language);
      if (matches.length > 0) {
        list = matches;
      }
    }

    const summaries: CommunityRecipeSummary[] = list.map((recipe) => {
      const ratingSummary = this.getRatingSummary(recipe.id);
      return {
        recipe,
        ratingSummary,
        isDemo: Boolean(recipe.isDemo)
      };
    });

    const copy = [...summaries];

    if (sort === 'most-reviewed') {
      return copy.sort((a, b) => {
        if (b.ratingSummary.totalRatings !== a.ratingSummary.totalRatings) {
          return b.ratingSummary.totalRatings - a.ratingSummary.totalRatings;
        }
        return b.ratingSummary.bayesianScore - a.ratingSummary.bayesianScore;
      });
    }

    if (sort === 'recent') {
      return copy.reverse();
    }

    // Default 'top-rated': sort by Bayesian score descending
    return copy.sort((a, b) => {
      if (b.ratingSummary.bayesianScore !== a.ratingSummary.bayesianScore) {
        return b.ratingSummary.bayesianScore - a.ratingSummary.bayesianScore;
      }
      if (b.ratingSummary.averageRating !== a.ratingSummary.averageRating) {
        return b.ratingSummary.averageRating - a.ratingSummary.averageRating;
      }
      return b.ratingSummary.totalRatings - a.ratingSummary.totalRatings;
    });
  }

  public getCommunityRecipeById(recipeId: string): Recipe | undefined {
    return this.communityRecipes.find((r) => r.id === recipeId);
  }

  public getCatalogueRecipes(params?: {
    search?: string;
    region?: string;
    category?: string;
    dietaryType?: string;
    dietPreference?: string;
    mealType?: string;
    ingredients?: string[];
  }): { recipes: Recipe[]; total: number } {
    let list = this.communityRecipes.filter((r) => r.id.startsWith('ind-') || r.id === 'sample-tomato-pappu');

    if (params?.region && params.region !== 'all' && params.region !== 'All') {
      list = list.filter((r) => r.region?.toLowerCase() === params.region?.toLowerCase());
    }

    if (params?.category && params.category !== 'all' && params.category !== 'All') {
      const catParam = params.category.toLowerCase();
      list = list.filter((r) => {
        const rc = r.category?.toLowerCase() || '';
        if (catParam === 'fish & seafood' || catParam === 'seafood') {
          return rc === 'seafood' || rc === 'fish & seafood';
        }
        if (catParam === 'roti & bread' || catParam === 'bread & roti') {
          return rc === 'bread & roti' || rc === 'roti & bread';
        }
        return rc === catParam;
      });
    }

    if (params?.dietaryType && params.dietaryType !== 'all') {
      list = list.filter((r) => r.dietaryType === params.dietaryType);
    }

    if (params?.dietPreference && params.dietPreference !== 'all') {
      if (params.dietPreference === 'vegan') {
        const ANIMAL_DAIRY_REGEX = /\b(milk|paneer|ghee|curd|yogurt|butter|cream|cheese|khoya|mawa|malai|egg|eggs|chicken|mutton|lamb|goat|fish|prawn|prawns|shrimp|crab|meat|beef|pork)\b/i;
        list = list.filter((r) => {
          if (r.dietaryType === 'non-veg') return false;
          if (['chicken', 'mutton', 'fish', 'egg'].includes(r.dietPreference || '')) return false;
          return !r.ingredients.some((ing) => {
            const name = ing.name.toLowerCase();
            if (name.includes('coconut milk') || name.includes('almond milk') || name.includes('soy milk')) return false;
            if (name.includes('ghee or oil') || name.includes('ghee / oil') || name.includes('ghee or peanut oil') ||
                name.includes('ghee or mustard oil') || name.includes('ghee or sesame oil') || name.includes('vegetable or chicken broth') ||
                name.includes('milk or water')) {
              return false;
            }
            return ANIMAL_DAIRY_REGEX.test(name);
          });
        });
      } else {
        list = list.filter((r) => r.dietPreference === params.dietPreference);
      }
    }

    if (params?.mealType && params.mealType !== 'all') {
      list = list.filter((r) => r.mealType === params.mealType);
    }

    if (params?.search && params.search.trim()) {
      const q = params.search.toLowerCase().trim();
      list = list.filter((r) => {
        const matchName = r.name.toLowerCase().includes(q);
        const matchTe = r.nameTe ? r.nameTe.toLowerCase().includes(q) : false;
        const matchHi = r.nameHi ? r.nameHi.toLowerCase().includes(q) : false;
        const matchDesc = r.description.toLowerCase().includes(q);
        const matchCuisine = r.cuisine?.toLowerCase().includes(q) || false;
        const matchState = r.state?.toLowerCase().includes(q) || false;
        const matchIng = r.ingredients.some((i) => i.name.toLowerCase().includes(q));
        const matchTags = r.tags ? r.tags.some((t) => t.toLowerCase().includes(q)) : false;
        return matchName || matchTe || matchHi || matchDesc || matchCuisine || matchState || matchIng || matchTags;
      });
    }

    // Attach latest rating summaries and calculate ingredient match if ingredients provided
    const userIngredients = params?.ingredients && params.ingredients.length > 0
      ? params.ingredients.map((i) => i.toLowerCase().trim())
      : null;

    const enriched = list.map((recipe) => {
      const ratingSummary = this.getRatingSummary(recipe.id);

      if (!userIngredients || userIngredients.length === 0) {
        return {
          ...recipe,
          ratingSummary
        };
      }

      const matched: string[] = [];
      const missing: string[] = [];

      recipe.ingredients.forEach((ing) => {
        const ingLower = ing.name.toLowerCase();
        const hasMatch = userIngredients.some((u) => ingLower.includes(u) || u.includes(ingLower));
        if (hasMatch) {
          matched.push(ing.name);
        } else {
          missing.push(ing.name);
        }
      });

      return {
        ...recipe,
        availableIngredients: matched,
        missingIngredients: missing,
        ingredients: recipe.ingredients.map((ing) => ({
          ...ing,
          isAvailable: matched.includes(ing.name)
        })),
        ratingSummary
      };
    });

    // If ingredients provided, sort descending by match percentage
    if (userIngredients && userIngredients.length > 0) {
      enriched.sort((a, b) => {
        const matchA = a.ingredients.length > 0 ? (a.availableIngredients.length / a.ingredients.length) : 0;
        const matchB = b.ingredients.length > 0 ? (b.availableIngredients.length / b.ingredients.length) : 0;
        if (matchB !== matchA) return matchB - matchA;
        return (b.ratingSummary?.bayesianScore || 0) - (a.ratingSummary?.bayesianScore || 0);
      });
    }

    return {
      recipes: enriched,
      total: enriched.length
    };
  }

  public registerRecipeIfNew(recipe: Recipe) {
    if (!this.communityRecipes.some((r) => r.id === recipe.id)) {
      this.communityRecipes.push(recipe);
      this.saveRecipesToDisk();
    }
  }
}

export const reviewStore = new ReviewStore();


