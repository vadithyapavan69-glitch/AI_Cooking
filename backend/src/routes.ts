import { Router, Request, Response } from 'express';
import multer from 'multer';
import {
  generateRecipesWithGemini,
  analyzeIngredientsImage,
  analyzeFridgeImageWithGemini,
  generateMealPlanWithGemini,
  analyzeRecipeNutritionWithGemini,
  isGeminiConfigured,
  translateTextWithGemini,
  translateBatchWithGemini,
  translateRecipeWithGemini
} from './gemini.js';
import { GenerateRecipesRequest, SupportedLanguage } from './types.js';
import { reviewStore } from './reviewStore.js';
import { findAlternativeMeals } from './mealPlanEngine.js';

export const apiRouter = Router();

// Configure Multer for in-memory file uploads with 10MB limit
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files (JPEG, PNG, WebP) are allowed!'));
    }
  }
});

// GET /api/health
apiRouter.get('/health', (_req: Request, res: Response) => {
  const configured = isGeminiConfigured();
  res.json({
    status: 'ok',
    service: 'AI MANTRA API',
    geminiConfigured: configured,
    mode: configured ? 'live' : 'demo',
    timestamp: new Date().toISOString()
  });
});

// POST /api/recipes/generate
apiRouter.post('/recipes/generate', async (req: Request, res: Response) => {
  try {
    const { ingredients, language, dietaryPreference, mealType, servings, availableOnly } = req.body;

    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({
        success: false,
        recipes: [],
        isDemo: true,
        source: 'demo',
        message: 'Please provide at least one ingredient.'
      });
    }

    // Clean and normalize ingredients list
    const cleanedIngredients = ingredients
      .map((item: any) => (typeof item === 'string' ? item.trim() : ''))
      .filter((item: string) => item.length > 0);

    if (cleanedIngredients.length === 0) {
      return res.status(400).json({
        success: false,
        recipes: [],
        isDemo: true,
        source: 'demo',
        message: 'No valid ingredients found in request.'
      });
    }

    const payload: GenerateRecipesRequest = {
      ingredients: cleanedIngredients,
      language: (['en', 'te', 'hi'].includes(language) ? language : 'en') as SupportedLanguage,
      dietaryPreference,
      mealType,
      servings: Number(servings) || 2,
      availableOnly: Boolean(availableOnly)
    };

    const result = await generateRecipesWithGemini(payload);

    // Register generated recipes so they are rateable in community store
    const recipesWithRating = result.recipes.map((rec) => {
      reviewStore.registerRecipeIfNew(rec);
      const ratingSummary = reviewStore.getRatingSummary(rec.id);
      return {
        ...rec,
        ratingSummary
      };
    });

    res.json({
      success: true,
      recipes: recipesWithRating,
      isDemo: result.isDemo,
      source: result.isDemo ? 'demo' : 'gemini',
      message: result.error
    });
  } catch (error: any) {
    console.error('[API /recipes/generate] Unexpected error:', error);
    res.status(500).json({
      success: false,
      recipes: [],
      isDemo: true,
      source: 'demo',
      message: error?.message || 'Internal server error while generating recipes'
    });
  }
});

// GET /api/recipes/:recipeId
apiRouter.get('/recipes/:recipeId', (req: Request, res: Response) => {
  try {
    const { recipeId } = req.params;
    const recipe = reviewStore.getCommunityRecipeById(recipeId);
    if (!recipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found.' });
    }
    const ratingSummary = reviewStore.getRatingSummary(recipeId);
    res.json({
      success: true,
      recipe: {
        ...recipe,
        ratingSummary
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error?.message || 'Failed to fetch recipe.' });
  }
});

// POST /api/ingredients/analyze-image
apiRouter.post('/ingredients/analyze-image', upload.single('image'), async (req: Request, res: Response) => {
  try {
    let base64Data = '';
    let mimeType = 'image/jpeg';

    if (req.file) {
      // Multipart upload
      base64Data = req.file.buffer.toString('base64');
      mimeType = req.file.mimetype;
    } else if (req.body && req.body.imageBase64) {
      // Base64 JSON upload
      base64Data = req.body.imageBase64;
      mimeType = req.body.mimeType || 'image/jpeg';
    } else {
      return res.status(400).json({
        success: false,
        detectedIngredients: [],
        confidence: 'low',
        isDemo: true,
        message: 'No image file or imageBase64 payload provided.'
      });
    }

    const result = await analyzeIngredientsImage(base64Data, mimeType);

    res.json({
      success: true,
      detectedIngredients: result.ingredients,
      confidence: result.confidence,
      isDemo: result.isDemo,
      message: result.error
    });
  } catch (error: any) {
    console.error('[API /ingredients/analyze-image] Error:', error);
    res.status(500).json({
      success: false,
      detectedIngredients: [],
      confidence: 'low',
      isDemo: true,
      message: error?.message || 'Error processing ingredient photo.'
    });
  }
});

// POST /api/translate
apiRouter.post('/translate', async (req: Request, res: Response) => {
  try {
    const { text, targetLanguage } = req.body;
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ success: false, translatedText: '', language: targetLanguage });
    }

    const translatedText = await translateTextWithGemini(
      text,
      (['en', 'te', 'hi'].includes(targetLanguage) ? targetLanguage : 'en') as SupportedLanguage
    );

    res.json({
      success: true,
      translatedText,
      language: targetLanguage
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      translatedText: req.body?.text || '',
      language: req.body?.targetLanguage || 'en',
      message: error?.message
    });
  }
});

// POST /api/translate/batch
apiRouter.post('/translate/batch', async (req: Request, res: Response) => {
  try {
    const { texts, targetLanguage } = req.body;
    if (!texts || !Array.isArray(texts)) {
      return res.status(400).json({ success: false, translations: [], language: targetLanguage });
    }

    const lang = (['en', 'te', 'hi'].includes(targetLanguage) ? targetLanguage : 'en') as SupportedLanguage;
    const translations = await translateBatchWithGemini(texts, lang);

    res.json({
      success: true,
      translations,
      language: targetLanguage
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      translations: req.body?.texts || [],
      language: req.body?.targetLanguage || 'en',
      message: error?.message
    });
  }
});

// GET /api/reviews/recipe/:recipeId
apiRouter.get('/reviews/recipe/:recipeId', (req: Request, res: Response) => {
  try {
    const { recipeId } = req.params;
    const { userId } = req.query;

    if (!recipeId) {
      return res.status(400).json({ success: false, message: 'Recipe ID is required.' });
    }

    const reviews = reviewStore.getReviewsForRecipe(recipeId);
    const summary = reviewStore.getRatingSummary(recipeId);
    const userReview = userId ? reviews.find((r) => r.userId === String(userId)) : undefined;

    res.json({
      success: true,
      recipeId,
      summary,
      reviews,
      userReview: userReview || null
    });
  } catch (error: any) {
    console.error('[API /reviews/recipe/:recipeId] Error:', error);
    res.status(500).json({ success: false, message: error?.message || 'Error fetching reviews.' });
  }
});

// POST /api/reviews
apiRouter.post('/reviews', (req: Request, res: Response) => {
  try {
    const { recipeId, recipeName, userId, userName, rating, comment } = req.body;

    if (!recipeId || typeof recipeId !== 'string' || !recipeId.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Recipe ID is required.'
      });
    }

    if (!userId || typeof userId !== 'string' || !userId.trim()) {
      return res.status(400).json({
        success: false,
        message: 'User ID is required.'
      });
    }

    const parsedRating = Number(rating);
    if (isNaN(parsedRating) || parsedRating < 1 || parsedRating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be an integer between 1 and 5.'
      });
    }

    if (!comment || typeof comment !== 'string' || comment.trim().length < 3) {
      return res.status(400).json({
        success: false,
        message: 'Review comment must be at least 3 characters long.'
      });
    }

    if (comment.trim().length > 1000) {
      return res.status(400).json({
        success: false,
        message: 'Review comment must be under 1000 characters.'
      });
    }

    const result = reviewStore.addReview({
      recipeId: recipeId.trim(),
      recipeName: recipeName ? String(recipeName).trim() : 'Recipe',
      userId: userId.trim(),
      userName: userName ? String(userName).trim() : 'Home Cook',
      rating: parsedRating,
      comment: comment.trim()
    });

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully!',
      review: result.review,
      summary: result.summary
    });
  } catch (error: any) {
    console.warn('[API /reviews POST] Validation/Duplicate error:', error?.message);
    res.status(400).json({
      success: false,
      message: error?.message || 'Failed to submit review.'
    });
  }
});

// PUT /api/reviews/:reviewId
apiRouter.put('/reviews/:reviewId', (req: Request, res: Response) => {
  try {
    const { reviewId } = req.params;
    const { userId, rating, comment, userName } = req.body;

    if (!userId || typeof userId !== 'string' || !userId.trim()) {
      return res.status(400).json({ success: false, message: 'User ID is required for verification.' });
    }

    if (rating !== undefined) {
      const parsed = Number(rating);
      if (isNaN(parsed) || parsed < 1 || parsed > 5) {
        return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5.' });
      }
    }

    if (comment !== undefined) {
      if (typeof comment !== 'string' || comment.trim().length < 3) {
        return res.status(400).json({ success: false, message: 'Review comment must be at least 3 characters long.' });
      }
      if (comment.trim().length > 1000) {
        return res.status(400).json({ success: false, message: 'Review comment must be under 1000 characters.' });
      }
    }

    const result = reviewStore.updateReview({
      reviewId,
      userId: userId.trim(),
      rating: rating !== undefined ? Number(rating) : undefined,
      comment: comment !== undefined ? String(comment).trim() : undefined,
      userName: userName !== undefined ? String(userName).trim() : undefined
    });

    res.json({
      success: true,
      message: 'Review updated successfully!',
      review: result.review,
      summary: result.summary
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error?.message || 'Failed to update review.'
    });
  }
});

// DELETE /api/reviews/:reviewId
apiRouter.delete('/reviews/:reviewId', (req: Request, res: Response) => {
  try {
    const { reviewId } = req.params;
    const userId = req.body?.userId || req.query?.userId;

    if (!userId || typeof userId !== 'string' || !userId.trim()) {
      return res.status(400).json({ success: false, message: 'User ID is required for verification.' });
    }

    const result = reviewStore.deleteReview({
      reviewId,
      userId: String(userId).trim()
    });

    res.json({
      success: true,
      message: 'Review deleted successfully.',
      recipeId: result.recipeId,
      summary: result.summary
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error?.message || 'Failed to delete review.'
    });
  }
});

// GET /api/community/top-rated
apiRouter.get('/community/top-rated', (req: Request, res: Response) => {
  try {
    const sortParam = (req.query.sort as 'top-rated' | 'most-reviewed' | 'recent') || 'top-rated';
    const languageParam = req.query.language as string | undefined;
    const communitySummaries = reviewStore.getCommunityRecipes(sortParam, languageParam);

    res.json({
      success: true,
      sort: sortParam,
      language: languageParam || 'en',
      recipes: communitySummaries
    });
  } catch (error: any) {
    console.error('[API /community/top-rated] Error:', error);
    res.status(500).json({ success: false, message: error?.message || 'Failed to fetch community recipes.' });
  }
});

// GET /api/catalogue
apiRouter.get('/catalogue', (req: Request, res: Response) => {
  try {
    const search = req.query.search as string | undefined;
    const region = req.query.region as string | undefined;
    const category = req.query.category as string | undefined;
    const dietaryType = req.query.dietaryType as string | undefined;
    const dietPreference = req.query.dietPreference as string | undefined;
    const mealType = req.query.mealType as string | undefined;
    
    // Ingredients can be comma-separated or array
    let ingredients: string[] | undefined = undefined;
    if (req.query.ingredients) {
      if (Array.isArray(req.query.ingredients)) {
        ingredients = req.query.ingredients.map(String);
      } else if (typeof req.query.ingredients === 'string') {
        ingredients = req.query.ingredients.split(',').map((s) => s.trim()).filter(Boolean);
      }
    }

    const result = reviewStore.getCatalogueRecipes({
      search,
      region,
      category,
      dietaryType,
      dietPreference,
      mealType,
      ingredients
    });

    const limit = req.query.limit ? Math.min(200, Math.max(1, Number(req.query.limit))) : undefined;
    const recipes = limit ? result.recipes.slice(0, limit) : result.recipes;

    res.json({
      success: true,
      total: result.total,
      count: recipes.length,
      recipes
    });
  } catch (error: any) {
    console.error('[API /catalogue] Error:', error);
    res.status(500).json({
      success: false,
      message: error?.message || 'Failed to fetch catalogue recipes.'
    });
  }
});

// POST /api/translate/recipe
apiRouter.post('/translate/recipe', async (req: Request, res: Response) => {
  try {
    const { recipe, targetLanguage } = req.body;
    if (!recipe || typeof recipe !== 'object') {
      return res.status(400).json({ success: false, message: 'Valid recipe object is required.' });
    }
    const lang = (['en', 'te', 'hi'].includes(targetLanguage) ? targetLanguage : 'en') as SupportedLanguage;
    if (lang === 'en') {
      return res.json({ success: true, recipe, language: 'en' });
    }
    const translatedRecipe = await translateRecipeWithGemini(recipe, lang);
    res.json({
      success: true,
      recipe: translatedRecipe,
      language: lang
    });
  } catch (error: any) {
    console.error('[API /translate/recipe] Error:', error);
    res.status(500).json({
      success: false,
      message: error?.message || 'Recipe translation failed.',
      recipe: req.body?.recipe
    });
  }
});

// ==========================================
// FEATURE 1: SMART FRIDGE AI IMAGE ANALYSIS
// ==========================================
apiRouter.post('/fridge/analyze-image', upload.single('image'), async (req: Request, res: Response) => {
  try {
    let base64Data = '';
    let mimeType = 'image/jpeg';

    if (req.file) {
      base64Data = req.file.buffer.toString('base64');
      mimeType = req.file.mimetype;
    } else if (req.body && req.body.imageBase64) {
      base64Data = req.body.imageBase64;
      mimeType = req.body.mimeType || 'image/jpeg';
    } else {
      return res.status(400).json({
        success: false,
        detectedIngredients: [],
        isDemo: true,
        message: 'No image file or imageBase64 payload provided.'
      });
    }

    const result = await analyzeFridgeImageWithGemini(base64Data, mimeType);
    res.json(result);
  } catch (error: any) {
    console.error('[API /fridge/analyze-image] Error:', error);
    res.status(500).json({
      success: false,
      detectedIngredients: [],
      isDemo: true,
      message: error?.message || 'Error processing fridge photo.'
    });
  }
});

// ==========================================
// FEATURE 2: AI NUTRITION ANALYZER
// ==========================================
apiRouter.post('/nutrition/analyze', async (req: Request, res: Response) => {
  try {
    const { recipe, servings } = req.body;
    if (!recipe) {
      return res.status(400).json({ success: false, message: 'Recipe object is required.' });
    }

    const requestedServings = Number(servings) || recipe.servings || 2;
    const analysis = await analyzeRecipeNutritionWithGemini(recipe, requestedServings);

    res.json({
      success: true,
      analysis
    });
  } catch (error: any) {
    console.error('[API /nutrition/analyze] Error:', error);
    res.status(500).json({
      success: false,
      message: error?.message || 'Failed to analyze nutrition.'
    });
  }
});

// ==========================================
// FEATURE 3: WEEKLY AI MEAL PLANNER
// ==========================================
apiRouter.post('/meal-plan/generate', async (req: Request, res: Response) => {
  try {
    const { dietaryPreference, dailyBudget, exclusions, language, servings } = req.body;
    const plan = await generateMealPlanWithGemini({
      dietaryPreference,
      dailyBudget: Number(dailyBudget) || 500,
      exclusions: Array.isArray(exclusions) ? exclusions : [],
      language: (['en', 'te', 'hi'].includes(language) ? language : 'en') as SupportedLanguage,
      servings: Number(servings) || 2
    });

    res.json({
      success: true,
      mealPlan: plan
    });
  } catch (error: any) {
    console.error('[API /meal-plan/generate] Error:', error);
    res.status(500).json({
      success: false,
      message: error?.message || 'Failed to generate meal plan.'
    });
  }
});

apiRouter.get('/meal-plan/alternatives', (req: Request, res: Response) => {
  try {
    const { currentRecipeId, slot, dietaryPreference, exclusions } = req.query;
    const exclList = typeof exclusions === 'string' ? exclusions.split(',') : [];

    const alternatives = findAlternativeMeals(
      String(currentRecipeId || ''),
      (slot as any) || 'lunch',
      (dietaryPreference as any) || 'mixed',
      exclList
    );

    res.json({
      success: true,
      alternatives
    });
  } catch (error: any) {
    console.error('[API /meal-plan/alternatives] Error:', error);
    res.status(500).json({
      success: false,
      alternatives: [],
      message: error?.message || 'Failed to fetch alternative meals.'
    });
  }
});



