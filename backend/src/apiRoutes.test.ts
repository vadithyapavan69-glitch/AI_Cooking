import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'http';
import express from 'express';
import cors from 'cors';
import { apiRouter } from './routes.js';
import { reviewStore } from './reviewStore.js';

describe('AI MANTRA - API Endpoints Integration Test', () => {
  let server: http.Server;
  let baseUrl: string;

  before(async () => {
    const app = express();
    app.use(cors());
    app.use(express.json());
    app.use('/api', apiRouter);

    await new Promise<void>((resolve) => {
      server = app.listen(0, () => {
        const address = server.address() as any;
        baseUrl = `http://localhost:${address.port}/api`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise<void>((resolve) => {
      server.close(() => resolve());
    });
  });

  test('GET /api/health returns ok status', async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const body: any = await res.json();
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'AI MANTRA API');
  });

  test('GET /api/community/top-rated returns sorted community recipes', async () => {
    const res = await fetch(`${baseUrl}/community/top-rated?sort=top-rated`);
    assert.equal(res.status, 200);
    const body: any = await res.json();
    assert.equal(body.success, true);
    assert.ok(Array.isArray(body.recipes));
    assert.ok(body.recipes.length > 0);

    const first = body.recipes[0];
    assert.ok(first.recipe);
    assert.ok(first.ratingSummary);
    assert.ok(typeof first.ratingSummary.bayesianScore === 'number');
  });

  test('GET /api/community/top-rated?sort=most-reviewed and sort=recent work', async () => {
    const resReviewed = await fetch(`${baseUrl}/community/top-rated?sort=most-reviewed`);
    assert.equal(resReviewed.status, 200);
    const bodyReviewed: any = await resReviewed.json();
    assert.equal(bodyReviewed.sort, 'most-reviewed');

    const resRecent = await fetch(`${baseUrl}/community/top-rated?sort=recent`);
    assert.equal(resRecent.status, 200);
    const bodyRecent: any = await resRecent.json();
    assert.equal(bodyRecent.sort, 'recent');
  });

  const testRecipeId = `api-test-recipe-${Date.now()}`;
  const testUserId = `device-uuid-${Date.now()}`;
  let createdReviewId = '';

  test('POST /api/reviews creates a new review and calculates aggregates', async () => {
    const res = await fetch(`${baseUrl}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recipeId: testRecipeId,
        recipeName: 'Test Dum Aloo',
        userId: testUserId,
        userName: 'Aarav Sharma',
        rating: 5,
        comment: 'Amazing spices and the timer for simmering was accurate!'
      })
    });

    assert.equal(res.status, 201);
    const body: any = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.review.rating, 5);
    assert.equal(body.review.userName, 'Aarav Sharma');
    assert.equal(body.review.isDemo, false);
    assert.equal(body.summary.totalRatings, 1);
    assert.equal(body.summary.averageRating, 5);

    createdReviewId = body.review.id;
  });

  test('POST /api/reviews rejects duplicate review for same user and recipe', async () => {
    const res = await fetch(`${baseUrl}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recipeId: testRecipeId,
        recipeName: 'Test Dum Aloo',
        userId: testUserId,
        userName: 'Aarav Sharma',
        rating: 4,
        comment: 'Trying to double submit'
      })
    });

    assert.equal(res.status, 400);
    const body: any = await res.json();
    assert.equal(body.success, false);
    assert.match(body.message, /already reviewed this recipe/i);
  });

  test('POST /api/reviews validates invalid rating and empty comments', async () => {
    // Rating out of bounds
    const resInvalidRating = await fetch(`${baseUrl}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recipeId: testRecipeId,
        userId: 'other-user',
        rating: 6,
        comment: 'Too high rating'
      })
    });
    assert.equal(resInvalidRating.status, 400);

    // Empty or short comment
    const resShortComment = await fetch(`${baseUrl}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recipeId: testRecipeId,
        userId: 'other-user-2',
        rating: 5,
        comment: 'ok' // only 2 chars
      })
    });
    assert.equal(resShortComment.status, 400);
  });

  test('GET /api/reviews/recipe/:recipeId returns reviews list and userReview', async () => {
    const res = await fetch(`${baseUrl}/reviews/recipe/${testRecipeId}?userId=${testUserId}`);
    assert.equal(res.status, 200);
    const body: any = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.reviews.length, 1);
    assert.ok(body.userReview);
    assert.equal(body.userReview.id, createdReviewId);
    assert.equal(body.summary.averageRating, 5);
  });

  test('PUT /api/reviews/:reviewId allows user to update their review', async () => {
    const res = await fetch(`${baseUrl}/reviews/${createdReviewId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: testUserId,
        rating: 4,
        comment: 'Updated: loved it, 4 stars after trying again!'
      })
    });

    assert.equal(res.status, 200);
    const body: any = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.review.rating, 4);
    assert.equal(body.summary.averageRating, 4.0);
  });

  test('DELETE /api/reviews/:reviewId allows user to delete their review', async () => {
    const res = await fetch(`${baseUrl}/reviews/${createdReviewId}?userId=${testUserId}`, {
      method: 'DELETE'
    });

    assert.equal(res.status, 200);
    const body: any = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.summary.totalRatings, 0);

    // Verify deletion via GET
    const resCheck = await fetch(`${baseUrl}/reviews/recipe/${testRecipeId}?userId=${testUserId}`);
    const bodyCheck: any = await resCheck.json();
    assert.equal(bodyCheck.reviews.length, 0);
    assert.equal(bodyCheck.userReview, null);
  });

  test('POST /api/recipes/generate attaches ratingSummary to every generated recipe', async () => {
    const res = await fetch(`${baseUrl}/recipes/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ingredients: ['tomatoes', 'onions', 'rice'],
        language: 'en'
      })
    });

    assert.equal(res.status, 200);
    const body: any = await res.json();
    assert.equal(body.success, true);
    assert.ok(body.recipes.length > 0);

    body.recipes.forEach((rec: any) => {
      assert.ok(rec.id);
      assert.ok(rec.name);
      assert.ok(rec.ratingSummary);
      assert.ok(typeof rec.ratingSummary.averageRating === 'number');
      assert.ok(typeof rec.ratingSummary.totalRatings === 'number');
    });
  });

  // FEATURE 1 TEST: Smart Fridge AI Image Analysis
  test('POST /api/fridge/analyze-image processes fridge photo and returns ingredients with category and expiry', async () => {
    // 1x1 base64 transparent PNG
    const dummyBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    const res = await fetch(`${baseUrl}/fridge/analyze-image`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        imageBase64: dummyBase64,
        mimeType: 'image/png'
      })
    });

    assert.equal(res.status, 200);
    const body: any = await res.json();
    assert.equal(body.success, true);
    assert.ok(Array.isArray(body.detectedIngredients));
    assert.ok(body.detectedIngredients.length > 0);

    const first = body.detectedIngredients[0];
    assert.ok(first.name);
    assert.ok(first.category);
    assert.ok(first.confidence);
    assert.ok('expiryDate' in first); // null or date string, never invented
  });

  // FEATURE 2 TEST: AI Nutrition Analyzer
  test('POST /api/nutrition/analyze returns macros, serving recalculation, and healthier swaps', async () => {
    const res = await fetch(`${baseUrl}/nutrition/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recipe: {
          id: 'test-biryani',
          name: 'Chicken Dum Biryani',
          servings: 2,
          ingredients: [
            { name: 'Basmati Rice', quantity: '2 cups', isAvailable: true },
            { name: 'Chicken', quantity: '500g', isAvailable: true },
            { name: 'Ghee', quantity: '2 tbsp', isAvailable: true }
          ]
        },
        servings: 4
      })
    });

    assert.equal(res.status, 200);
    const body: any = await res.json();
    assert.equal(body.success, true);
    assert.ok(body.analysis);
    assert.equal(body.analysis.servings, 4);

    const { perServing, total, healthScore, healthierAlternatives } = body.analysis;
    assert.ok(perServing.calories > 0);
    assert.ok(perServing.protein > 0);
    assert.ok(perServing.carbs > 0);
    assert.ok(perServing.fat > 0);
    assert.ok(total.calories >= perServing.calories);
    assert.ok(healthScore >= 1 && healthScore <= 100);
    assert.ok(Array.isArray(healthierAlternatives));
    assert.ok(healthierAlternatives.length > 0);
  });

  // FEATURE 3 TEST: Weekly AI Meal Planner
  test('POST /api/meal-plan/generate creates 7-day meal plan with breakfast, lunch, dinner, snack', async () => {
    const res = await fetch(`${baseUrl}/meal-plan/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dietaryPreference: 'veg',
        dailyBudget: 600,
        exclusions: ['peanuts']
      })
    });

    assert.equal(res.status, 200);
    const body: any = await res.json();
    assert.equal(body.success, true);
    assert.ok(body.mealPlan);

    const plan = body.mealPlan;
    assert.equal(plan.days.length, 7);
    assert.equal(plan.dietaryPreference, 'veg');
    assert.equal(plan.dailyBudget, 600);
    assert.ok(plan.weeklyTotalCost > 0);
    assert.ok(plan.averageDailyCalories > 0);

    // Verify first day has 4 meal slots
    const day1 = plan.days[0];
    assert.equal(day1.meals.length, 4);
    assert.equal(day1.meals[0].slot, 'breakfast');
    assert.equal(day1.meals[1].slot, 'lunch');
    assert.equal(day1.meals[2].slot, 'snack');
    assert.equal(day1.meals[3].slot, 'dinner');
  });

  test('GET /api/meal-plan/alternatives returns valid replacement choices for meal swapping', async () => {
    const res = await fetch(`${baseUrl}/meal-plan/alternatives?currentRecipeId=sample-recipe&slot=lunch&dietaryPreference=veg`);
    assert.equal(res.status, 200);
    const body: any = await res.json();
    assert.equal(body.success, true);
    assert.ok(Array.isArray(body.alternatives));
    assert.ok(body.alternatives.length > 0);
  });
});
