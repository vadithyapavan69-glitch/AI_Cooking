const fs = require('fs');
const path = require('path');

// 1. Load backend catalogueData.ts
const backendPath = path.resolve(__dirname, '../backend/src/catalogueData.ts');
const backendContent = fs.readFileSync(backendPath, 'utf8');

const bStart = backendContent.indexOf('export const INDIAN_CATALOGUE_RECIPES: Recipe[] = [');
const bEnd = backendContent.indexOf('];\n\nexport const CATALOGUE_REVIEWS');

if (bStart === -1 || bEnd === -1) {
  console.error('Cannot find bounds in backend catalogueData.ts');
  process.exit(1);
}

const raw106 = JSON.parse(backendContent.substring(bStart + 'export const INDIAN_CATALOGUE_RECIPES: Recipe[] = '.length, bEnd + 1));
console.log('Loaded 106 recipes from backend catalogueData.ts');

// 2. Load demo recipe sample-tomato-pappu from community_recipes.json
const commRecipes = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../backend/data/community_recipes.json'), 'utf8'));
const evalSample = commRecipes.find(r => r.id === 'sample-tomato-pappu');
if (!evalSample) {
  console.error('Could not find sample-tomato-pappu in community_recipes.json');
  process.exit(1);
}
console.log('Loaded sample demo recipe:', evalSample.id, evalSample.name);

// Combine to exactly 107 recipes
const all107 = [evalSample, ...raw106];
console.log('Total combined recipes:', all107.length);

// 3. Load image mapping if available
const mappingPath = path.resolve(__dirname, 'recipe_image_mapping.json');
let imageMapping = {};
if (fs.existsSync(mappingPath)) {
  imageMapping = JSON.parse(fs.readFileSync(mappingPath, 'utf8'));
}

// 4. Exact verified video mappings
const VERIFIED_RECIPE_VIDEOS = {
  'sample-tomato-pappu': {
    videoUrl: 'https://www.youtube.com/embed/qcl4ULYhjDg',
    videoType: 'youtube',
    videoSource: "Hebbar's Kitchen",
    videoAttribution: 'Andhra Tomato Pappu Dal preparation tutorial by Hebbars Kitchen',
    videoPoster: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
  },
  'ind-hyderabadi-chicken-biryani': {
    videoUrl: 'https://www.youtube.com/embed/02cOFpsJDso',
    previewVideoUrl: '/videos/previews/biryani-cooking.webm',
    videoType: 'youtube',
    videoSource: 'Get Curried',
    videoAttribution: 'Royal Hyderabadi Dum Biryani cooking masterclass by Get Curried',
    videoPoster: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80'
  },
  'ind-tamil-classic-masala-dosa': {
    videoUrl: 'https://www.youtube.com/embed/XGqr7DqaHqA',
    previewVideoUrl: '/videos/previews/breakfast-preview.webm',
    videoType: 'youtube',
    videoSource: "Hebbar's Kitchen",
    videoAttribution: 'Crispy South Indian Masala Dosa & Batter preparation guide by Hebbars Kitchen',
    videoPoster: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  },
  'ind-tamil-kanchipuram-idli': {
    videoUrl: 'https://www.youtube.com/embed/G3-FcHybhjk',
    previewVideoUrl: '/videos/previews/idiyappam-preview.webm',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Fluffy Soft Temple Idli & Sambar Breakfast tutorial by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  },
  'ind-tamil-medu-vada-sambar': {
    videoUrl: 'https://www.youtube.com/embed/ng3_Q8G6KGs',
    previewVideoUrl: '/videos/previews/snacks-vada.webm',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Crispy Medu Vada / Urad Dal Vada preparation by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80'
  },
  'ind-punjabi-butter-chicken': {
    videoUrl: 'https://www.youtube.com/embed/a03U45jFxOI',
    videoType: 'youtube',
    videoSource: 'Varun Inamdar (The Bombay Chef)',
    videoAttribution: 'Restaurant Style Murgh Makhani / Butter Chicken by Varun Inamdar',
    videoPoster: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80'
  },
  'ind-punjabi-dal-makhani': {
    videoUrl: 'https://www.youtube.com/embed/dOiwccflDkY',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Dhabe Wali Authentic Slow-Cooked Dal Makhani by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
  },
  'ind-punjabi-amritsari-chole': {
    videoUrl: 'https://www.youtube.com/embed/UJCzkpCqSGI',
    videoType: 'youtube',
    videoSource: 'Varun Inamdar (Rajshri Food)',
    videoAttribution: 'Authentic Amritsari Pindi Chole preparation tutorial by Varun Inamdar',
    videoPoster: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80'
  },
  'ind-delhi-chole-bhature': {
    videoUrl: 'https://www.youtube.com/embed/UJCzkpCqSGI',
    videoType: 'youtube',
    videoSource: 'Varun Inamdar (Rajshri Food)',
    videoAttribution: 'Delhi Style Chole Bhature Masterclass by Varun Inamdar',
    videoPoster: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80'
  },
  'ind-punjabi-paneer-tikka-masala': {
    videoUrl: 'https://www.youtube.com/embed/a30BLUQiFoc',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Restaurant style Paneer Butter Masala by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80'
  },
  'ind-punjabi-rajma-masala': {
    videoUrl: 'https://www.youtube.com/embed/e7N93e5dKtM',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Punjabi Tariwale Rajma Chawal Recipe RB Style by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
  },
  'ind-punjabi-aloo-paratha': {
    videoUrl: 'https://www.youtube.com/embed/j3pDXY9fqSo',
    previewVideoUrl: '/videos/previews/roti-gujarati.webm',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Authentic Mom-Style Crispy Aloo Paratha with Makhan by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80'
  },
  'ind-punjabi-gulab-jamun': {
    videoUrl: 'https://www.youtube.com/embed/gR75urPSOkI',
    videoType: 'youtube',
    videoSource: 'Varun Inamdar (Rajshri Food)',
    videoAttribution: 'Traditional Shahi Khoya Gulab Jamun dessert tutorial by Varun Inamdar',
    videoPoster: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  },
  'ind-maha-misal-pav': {
    videoUrl: 'https://www.youtube.com/embed/R1AfI17BzZs',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Fiery Kolhapuri Kat Misal Pav street-food tutorial by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80'
  },
  'ind-maha-vada-pav': {
    videoUrl: 'https://www.youtube.com/embed/lrAzNrre5oo',
    previewVideoUrl: '/videos/previews/snacks-paniyaram.webm',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Chowpatty Style Spicy Batata Vada Pav by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80'
  },
  'ind-maha-pav-bhaji': {
    videoUrl: 'https://www.youtube.com/embed/rSLiOqJ2egU',
    videoType: 'youtube',
    videoSource: 'Varun Inamdar (Rajshri Food)',
    videoAttribution: 'Mumbai Chowpatty Butter Pav Bhaji recipe by Varun Inamdar',
    videoPoster: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80'
  },
  'ind-maha-kanda-poha': {
    videoUrl: 'https://www.youtube.com/embed/LAcFkm5Soq8',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Authentic Maharashtrian Kanda Poha breakfast recipe by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  },
  'ind-goan-fish-curry': {
    videoUrl: 'https://www.youtube.com/embed/UXDDeLopMwY',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Coastal Coconut Fish Curry (Xitt Codi style) by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  },
  'ind-gujarati-khaman-dhokla': {
    videoUrl: 'https://www.youtube.com/embed/Vm2nwo8UhJ4',
    videoType: 'youtube',
    videoSource: 'Chef Ranveer Brar',
    videoAttribution: 'Authentic Gujarati Steamed Dhokla / Khaman recipe by Chef Ranveer Brar',
    videoPoster: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  },
  'ind-bengali-sponge-rasgulla': {
    videoUrl: 'https://www.youtube.com/embed/1aANXUEK7wk',
    previewVideoUrl: '/videos/previews/sweets-jalebi.webm',
    videoType: 'youtube',
    videoSource: 'Smita Deo (Get Curried)',
    videoAttribution: 'Authentic Kolkata Spongy Rosogolla sweet making by Smita Deo',
    videoPoster: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  }
};

// Process each recipe cleanly
let verifiedCount = 0;
for (const recipe of all107) {
  // 1. Clean any old video fields
  delete recipe.videoUrl;
  delete recipe.previewVideoUrl;
  delete recipe.videoPoster;
  delete recipe.videoType;
  delete recipe.videoSource;
  delete recipe.videoAttribution;

  // 2. Attach updated image if in mapping
  if (imageMapping[recipe.id]) {
    recipe.imageUrl = imageMapping[recipe.id].imageUrl;
    recipe.imageSource = imageMapping[recipe.id].imageSource;
  }

  // 3. Attach verified video if in mapping
  if (VERIFIED_RECIPE_VIDEOS[recipe.id]) {
    const v = VERIFIED_RECIPE_VIDEOS[recipe.id];
    recipe.videoUrl = v.videoUrl;
    if (v.previewVideoUrl) recipe.previewVideoUrl = v.previewVideoUrl;
    recipe.videoPoster = v.videoPoster;
    recipe.videoType = v.videoType;
    recipe.videoSource = v.videoSource;
    recipe.videoAttribution = v.videoAttribution;
    verifiedCount++;
  }
}

console.log(`Applied verified videos to ${verifiedCount} recipes. All other ${all107.length - verifiedCount} recipes are clean with no mismatched video!`);

// Construct frontend/src/data/indianCatalogue.ts
const frontendTs = `// Auto-generated Comprehensive Indian Food Catalogue (${all107.length} Recipes)
// Bundled locally on the frontend for 100% offline access, searching, and cooking

import { Recipe, SupportedLanguage } from '../types/recipe.js';

export const INDIAN_CATALOGUE_RECIPES: Recipe[] = ${JSON.stringify(all107, null, 2)};

export interface CatalogueFilterOptions {
  region?: string;
  category?: string;
  dietaryType?: string;
  dietPreference?: string;
  mealType?: string;
  search?: string;
  searchQuery?: string;
}

// Strict animal/dairy keywords regex for vegan verification
const ANIMAL_DAIRY_REGEX = /\\b(milk|paneer|ghee|curd|yogurt|butter|cream|cheese|khoya|mawa|malai|egg|eggs|chicken|mutton|lamb|goat|fish|prawn|prawns|shrimp|crab|meat|beef|pork)\\b/i;

/**
 * Audit if a recipe is strictly vegan (zero dairy, eggs, or meat)
 */
export function isVeganRecipe(recipe: Recipe): boolean {
  if (recipe.dietaryType === 'non-veg') return false;
  if (['chicken', 'mutton', 'fish', 'egg'].includes(recipe.dietPreference || '')) return false;

  const hasAnimal = recipe.ingredients.some((ing) => {
    const name = ing.name.toLowerCase();
    if (name.includes('coconut milk') || name.includes('almond milk') || name.includes('soy milk')) {
      return false;
    }
    if (
      name.includes('ghee or oil') ||
      name.includes('ghee / oil') ||
      name.includes('ghee or peanut oil') ||
      name.includes('ghee or mustard oil') ||
      name.includes('ghee or sesame oil') ||
      name.includes('vegetable or chicken broth') ||
      name.includes('milk or water')
    ) {
      return false;
    }
    return ANIMAL_DAIRY_REGEX.test(name);
  });

  return !hasAnimal;
}

/**
 * Filter catalogue recipes by region, category, diet, and search query
 */
export function filterCatalogue(options: CatalogueFilterOptions): Recipe[] {
  let list = [...INDIAN_CATALOGUE_RECIPES];

  if (options.region && options.region !== 'all' && options.region !== 'All') {
    list = list.filter((r) => r.region?.toLowerCase() === options.region?.toLowerCase());
  }

  if (options.category && options.category !== 'all' && options.category !== 'All') {
    list = list.filter((r) => {
      const cat = r.category?.toLowerCase() || '';
      const opt = options.category?.toLowerCase() || '';
      if (opt === 'fish & seafood' || opt === 'seafood') {
        return cat === 'seafood' || cat === 'fish & seafood';
      }
      if (opt === 'roti & bread' || opt === 'bread & roti') {
        return cat === 'bread & roti' || cat === 'roti & bread';
      }
      return cat === opt;
    });
  }

  if (options.dietaryType && options.dietaryType !== 'all') {
    list = list.filter((r) => r.dietaryType === options.dietaryType);
  }

  if (options.dietPreference && options.dietPreference !== 'all') {
    if (options.dietPreference === 'vegan') {
      list = list.filter((r) => isVeganRecipe(r));
    } else {
      list = list.filter((r) => r.dietPreference === options.dietPreference);
    }
  }

  if (options.mealType && options.mealType !== 'all') {
    list = list.filter((r) => r.mealType === options.mealType);
  }

  const query = options.searchQuery || options.search;
  if (query && query.trim().length > 0) {
    const q = query.toLowerCase().trim();
    list = list.filter((r) => {
      const matchName = r.name.toLowerCase().includes(q);
      const matchTe = r.nameTe ? r.nameTe.toLowerCase().includes(q) : false;
      const matchHi = r.nameHi ? r.nameHi.toLowerCase().includes(q) : false;
      const matchDesc = r.description ? r.description.toLowerCase().includes(q) : false;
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
      if (options.dietaryPreference === 'vegan') return isVeganRecipe(r);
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
fs.writeFileSync(frontendPath, frontendTs, 'utf8');
console.log('Wrote frontend/src/data/indianCatalogue.ts successfully!');
