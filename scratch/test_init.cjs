const fs = require('fs');
const path = require('path');

// Helper to generate a realistic recipe object
function createRecipe(data) {
  const prep = data.prepTimeMinutes || 15;
  const cook = data.cookTimeMinutes || 20;
  const total = prep + cook;
  const servings = data.servings || 4;
  const rating = data.rating || 4.8;
  const ratingsCount = data.ratingsCount || Math.floor(Math.random() * 50) + 60;
  const reviewsCount = data.reviewsCount || Math.floor(ratingsCount * 0.3);

  return {
    id: data.id,
    name: data.name,
    nameTe: data.nameTe,
    nameHi: data.nameHi,
    description: data.description,
    imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    prepTimeMinutes: prep,
    cookTimeMinutes: cook,
    totalTimeMinutes: total,
    servings: servings,
    difficulty: data.difficulty || 'Easy',
    cuisine: data.cuisine,
    region: data.region,
    state: data.state,
    category: data.category,
    dietaryType: data.dietaryType || 'veg',
    dietPreference: data.dietPreference || 'veg',
    mealType: data.mealType || 'lunch',
    tags: data.tags || [],
    availableIngredients: (data.ingredients || []).slice(0, 4).map(i => i.name),
    missingIngredients: (data.ingredients || []).slice(4).map(i => i.name),
    ingredients: data.ingredients || [],
    equipment: data.equipment || ['Pan', 'Spatula', 'Knife'],
    steps: (data.steps || []).map((st, idx) => ({
      stepNumber: idx + 1,
      instruction: st.instruction,
      durationSeconds: typeof st.durationSeconds === 'number' ? st.durationSeconds : (st.isTimed ? 300 : 0),
      isTimed: Boolean(st.isTimed),
      heatLevel: st.heatLevel || 'medium',
      actionType: st.actionType || 'cook',
      ingredientsUsed: st.ingredientsUsed || [],
      tips: st.tips || 'Stir gently and monitor heat to preserve aromatics.'
    })),
    safetyNotes: data.safetyNotes || 'Handle hot cookware with caution and cook food to safe internal temperature.',
    language: 'en',
    isDemo: true,
    ratingSummary: {
      recipeId: data.id,
      averageRating: rating,
      totalRatings: ratingsCount,
      reviewCount: reviewsCount,
      bayesianScore: Number((rating - 0.05).toFixed(2))
    }
  };
}

console.log('Catalogue builder helper initialized.');
