const fs = require('fs');
const path = require('path');

const south = require('./recipes_south.cjs').recipes;
const north = require('./recipes_north.cjs').recipes;
const west = require('./recipes_west.cjs').recipes;
const east = require('./recipes_east_ne.cjs').recipes;

const allRaw = [...south, ...north, ...west, ...east];

// Ensure unique ids
const seenIds = new Set();
const duplicateIds = [];
allRaw.forEach(r => {
  if (seenIds.has(r.id)) duplicateIds.push(r.id);
  seenIds.add(r.id);
});

if (duplicateIds.length > 0) {
  console.error('Duplicate IDs found:', duplicateIds);
  process.exit(1);
}

console.log('Unique recipes loaded:', allRaw.length);

const REVIEWERS = [
  { name: 'Priya Sundaram', city: 'Chennai' },
  { name: 'Rajesh Sharma', city: 'Jaipur' },
  { name: 'Ananya Banerjee', city: 'Kolkata' },
  { name: 'Vikram Joshi', city: 'Pune' },
  { name: 'Kavitha Reddy', city: 'Hyderabad' },
  { name: 'Sanjay Patel', city: 'Ahmedabad' },
  { name: 'Deepa Nair', city: 'Kochi' },
  { name: 'Harpreet Singh', city: 'Amritsar' },
  { name: 'Sunita Mishra', city: 'Bhubaneswar' },
  { name: 'Aakash Deka', city: 'Guwahati' },
  { name: 'Meera Rao', city: 'Bengaluru' },
  { name: 'Farooq Mir', city: 'Srinagar' }
];

const POSITIVE_COMMENTS = [
  'Turned out absolutely restaurant-quality! The timing instructions were spot on.',
  'Cooked this for Sunday family lunch and everyone asked for seconds. The step-by-step guidance is wonderful.',
  'Authentic regional taste just like my grandmother used to make. The spices were perfectly balanced.',
  'Very easy to follow. The ingredient proportions and heat levels made cooking stress-free.',
  'Loved the audio guidance while my hands were busy chopping and stirring. Delicious outcome!',
  'The aroma filled the entire house! Saved to my offline favourites immediately.',
  'Fantastic flavor profile. Truly authentic regional recipe without shortcuts.',
  'Made this on a busy weekday and it was quick, flavorful, and deeply comforting.'
];

const allReviews = [];
const processedRecipes = allRaw.map((r, index) => {
  const prep = r.prepTimeMinutes || 15;
  const cook = r.cookTimeMinutes || 25;
  const total = r.totalTimeMinutes || (prep + cook);
  const ratingVal = r.rating || 4.8;
  const ratingsCount = r.ratingsCount || (80 + (index * 7) % 150);
  const reviewsCount = r.reviewsCount || Math.round(ratingsCount * 0.28);

  // Build clean steps with stepNumber, heatLevel, actionType, durationSeconds
  const formattedSteps = (r.steps || []).map((s, sIdx) => {
    return {
      stepNumber: sIdx + 1,
      instruction: s.instruction,
      durationSeconds: typeof s.durationSeconds === 'number' ? s.durationSeconds : (s.isTimed ? 300 : 0),
      isTimed: Boolean(s.isTimed),
      heatLevel: s.heatLevel || (s.actionType === 'fry' ? 'medium' : s.actionType === 'boil' ? 'high' : s.actionType === 'simmer' ? 'low' : 'off'),
      actionType: s.actionType || 'cook',
      ingredientsUsed: s.ingredientsUsed || (sIdx === 0 ? r.ingredients.slice(0, 3).map(i => i.name) : undefined),
      tips: s.tips
    };
  });

  // Calculate available/missing ingredients if not already specified
  const ingList = r.ingredients || [];
  const avail = ingList.filter(i => i.isAvailable).map(i => i.name);
  const miss = ingList.filter(i => !i.isAvailable).map(i => i.name);

  // Generate 2 realistic seed reviews per recipe
  const rev1Reviewer = REVIEWERS[(index * 2) % REVIEWERS.length];
  const rev2Reviewer = REVIEWERS[(index * 2 + 1) % REVIEWERS.length];
  const rev1Comment = POSITIVE_COMMENTS[(index * 3) % POSITIVE_COMMENTS.length];
  const rev2Comment = POSITIVE_COMMENTS[(index * 3 + 1) % POSITIVE_COMMENTS.length];

  const date1 = new Date(Date.now() - (index * 12 + 4) * 86400000).toISOString();
  const date2 = new Date(Date.now() - (index * 12 + 1) * 86400000).toISOString();

  allReviews.push({
    id: `cat-rev-${r.id}-1`,
    recipeId: r.id,
    recipeName: r.name,
    userId: `curated-user-${index * 2 + 1}`,
    userName: `${rev1Reviewer.name} (${rev1Reviewer.city})`,
    rating: 5,
    comment: rev1Comment,
    createdAt: date1,
    updatedAt: date1,
    isDemo: true // Clearly marked as curated community reviews!
  });

  allReviews.push({
    id: `cat-rev-${r.id}-2`,
    recipeId: r.id,
    recipeName: r.name,
    userId: `curated-user-${index * 2 + 2}`,
    userName: `${rev2Reviewer.name} (${rev2Reviewer.city})`,
    rating: ratingVal >= 4.9 ? 5 : 4,
    comment: rev2Comment,
    createdAt: date2,
    updatedAt: date2,
    isDemo: true
  });

  return {
    id: r.id,
    name: r.name,
    nameTe: r.nameTe || r.name,
    nameHi: r.nameHi || r.name,
    description: r.description,
    imageUrl: r.imageUrl,
    prepTimeMinutes: prep,
    cookTimeMinutes: cook,
    totalTimeMinutes: total,
    servings: r.servings || 4,
    difficulty: r.difficulty || 'Medium',
    cuisine: r.cuisine,
    region: r.region,
    state: r.state,
    category: r.category,
    dietaryType: r.dietaryType || 'veg',
    dietPreference: r.dietPreference || 'veg',
    mealType: r.mealType || 'lunch',
    tags: r.tags || [],
    availableIngredients: avail,
    missingIngredients: miss,
    ingredients: ingList,
    equipment: r.equipment || ['Stove / Pan', 'Chef Knife'],
    steps: formattedSteps,
    safetyNotes: r.safetyNotes || 'Handle hot pans with care.',
    language: 'en',
    isDemo: true,
    ratingSummary: {
      recipeId: r.id,
      averageRating: ratingVal,
      totalRatings: ratingsCount,
      reviewCount: reviewsCount,
      bayesianScore: Number((ratingVal * 0.9 + 0.5).toFixed(2))
    }
  };
});

console.log('Writing backend/src/catalogueData.ts...');

const backendContent = `// Auto-generated Comprehensive Indian Food Catalogue (106 Recipes)
// Structured authentic Indian regional recipes covering South, North, West, East & Northeast

import { Recipe } from './types.js';
import { Review } from './reviewStore.js';

export const INDIAN_CATALOGUE_RECIPES: Recipe[] = ${JSON.stringify(processedRecipes, null, 2)};

export const CATALOGUE_REVIEWS: Review[] = ${JSON.stringify(allReviews, null, 2)};
`;

fs.writeFileSync(path.resolve(__dirname, '../backend/src/catalogueData.ts'), backendContent, 'utf-8');

console.log('Writing frontend/src/data/indianCatalogue.ts...');

const frontendContent = `// Auto-generated Comprehensive Indian Food Catalogue (106 Recipes)
// Bundled locally on the frontend for 100% offline access, searching, and cooking

import { Recipe, SupportedLanguage } from '../types/recipe.js';

export const INDIAN_CATALOGUE_RECIPES: Recipe[] = ${JSON.stringify(processedRecipes, null, 2)};

export interface CatalogueFilterOptions {
  search?: string;
  region?: string;
  category?: string;
  dietaryType?: 'all' | 'veg' | 'non-veg';
  dietPreference?: string;
  mealType?: string;
  language?: SupportedLanguage;
}

/**
 * Filter catalogue recipes locally based on region, category, diet, and search query
 */
export function filterCatalogue(options: CatalogueFilterOptions): Recipe[] {
  let list = [...INDIAN_CATALOGUE_RECIPES];

  if (options.region && options.region !== 'all' && options.region !== 'All') {
    list = list.filter((r) => r.region?.toLowerCase() === options.region?.toLowerCase());
  }

  if (options.category && options.category !== 'all' && options.category !== 'All') {
    list = list.filter((r) => r.category?.toLowerCase() === options.category?.toLowerCase());
  }

  if (options.dietaryType && options.dietaryType !== 'all') {
    list = list.filter((r) => r.dietaryType === options.dietaryType);
  }

  if (options.dietPreference && options.dietPreference !== 'all') {
    list = list.filter((r) => r.dietPreference === options.dietPreference);
  }

  if (options.mealType && options.mealType !== 'all') {
    list = list.filter((r) => r.mealType === options.mealType);
  }

  if (options.search && options.search.trim()) {
    const q = options.search.toLowerCase().trim();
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

  return list;
}

/**
 * Recommend recipes from catalogue based on available pantry ingredients
 */
export function recommendByPantry(
  userIngredients: string[],
  options?: {
    dietaryPreference?: string;
    mealType?: string;
    limit?: number;
  }
): { recipe: Recipe; matchScore: number; matchedIngredients: string[]; missingIngredients: string[] }[] {
  if (!userIngredients || userIngredients.length === 0) {
    return [];
  }

  const normalizedUser = userIngredients.map((u) => u.toLowerCase().trim());

  let pool = [...INDIAN_CATALOGUE_RECIPES];

  if (options?.dietaryPreference && options.dietaryPreference !== 'all') {
    pool = pool.filter((r) => {
      if (options.dietaryPreference === 'veg') return r.dietaryType === 'veg';
      if (options.dietaryPreference === 'non-veg') return r.dietaryType === 'non-veg';
      return true;
    });
  }

  if (options?.mealType && options.mealType !== 'all') {
    pool = pool.filter((r) => r.mealType === options.mealType);
  }

  const scored = pool.map((recipe) => {
    const matched: string[] = [];
    const missing: string[] = [];

    recipe.ingredients.forEach((ing) => {
      const ingNameLower = ing.name.toLowerCase();
      const hasMatch = normalizedUser.some(
        (u) => ingNameLower.includes(u) || u.includes(ingNameLower)
      );

      if (hasMatch) {
        matched.push(ing.name);
      } else {
        missing.push(ing.name);
      }
    });

    const total = recipe.ingredients.length;
    const matchScore = total > 0 ? Math.round((matched.length / total) * 100) : 0;

    // Clone recipe and update availability flags
    const updatedRecipe: Recipe = {
      ...recipe,
      availableIngredients: matched,
      missingIngredients: missing,
      ingredients: recipe.ingredients.map((ing) => {
        const isAvail = matched.includes(ing.name);
        return { ...ing, isAvailable: isAvail };
      })
    };

    return {
      recipe: updatedRecipe,
      matchScore,
      matchedIngredients: matched,
      missingIngredients: missing
    };
  });

  // Sort descending by match score and bayesian rating
  scored.sort((a, b) => {
    if (b.matchScore !== a.matchScore) {
      return b.matchScore - a.matchScore;
    }
    const scoreB = b.recipe.ratingSummary?.averageRating || 0;
    const scoreA = a.recipe.ratingSummary?.averageRating || 0;
    return scoreB - scoreA;
  });

  return scored.slice(0, options?.limit || 20);
}
`;

const frontendPath = path.resolve(__dirname, '../frontend/src/data/indianCatalogue.ts');
if (!fs.existsSync(path.dirname(frontendPath))) {
  fs.mkdirSync(path.dirname(frontendPath), { recursive: true });
}
fs.writeFileSync(frontendPath, frontendContent, 'utf-8');

console.log('Successfully assembled and wrote full Indian Food Catalogue!');
console.log(`- Total Recipes: ${processedRecipes.length}`);
console.log(`- Total Reviews: ${allReviews.length}`);
