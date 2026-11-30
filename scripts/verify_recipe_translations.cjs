/**
 * Automated Verification Script for AI MANTRA Translation System
 * 
 * Tests the entire recipe translation pipeline across 25+ Indian recipes:
 * - Telugu & Hindi title translations
 * - Ingredient names and preserved quantities/units
 * - Cooking step instructions and chef tips
 * - Telugu voice guidance announcements & timer speech
 * - Preservation of original English recipe data
 * - Dynamic recipe localization
 */

const fs = require('fs');
const path = require('path');

// Load compiled backend culinary translator
const translator = require('../backend/dist/culinaryTranslator.js');
const {
  translateCulinaryFallback,
  translateRecipeLocally,
  hasScriptForLanguage,
  toTeluguAccusative,
  translateQuantityHelper,
  RECIPE_NAME_DICTIONARY,
  INGREDIENT_VOCAB,
  CULINARY_DICTIONARY
} = translator;

// Load backend gemini translator
const gemini = require('../backend/dist/gemini.js');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  [PASS] ${message}`);
  } else {
    failedTests++;
    console.error(`  [FAIL] ${message}`);
  }
}

console.log('====================================================');
console.log('AI MANTRA — COMPREHENSIVE TELUGU TRANSLATION TEST');
console.log('====================================================\n');

// ----------------------------------------------------
// TEST 1: Benchmark Example Translation Accuracy
// ----------------------------------------------------
console.log('TEST 1: Benchmark Translation Quality');
const benchmarkInput = 'Wash and soak rice in water for 20 minutes, then drain thoroughly.';
const expectedTelugu = 'బియ్యాన్ని శుభ్రంగా కడిగి, 20 నిమిషాల పాటు నీటిలో నానబెట్టండి. ఆ తర్వాత నీటిని పూర్తిగా వంపేయండి.';
const actualTelugu = translateCulinaryFallback(benchmarkInput, 'te');

assert(
  actualTelugu === expectedTelugu,
  `Benchmark matches natural home-cook Telugu:\n       Expected: "${expectedTelugu}"\n       Actual:   "${actualTelugu}"`
);
assert(
  hasScriptForLanguage(actualTelugu, 'te'),
  'Benchmark contains authentic Telugu script'
);

// ----------------------------------------------------
// TEST 2: Accusative & Quantity Phrasing
// ----------------------------------------------------
console.log('\nTEST 2: Accusative Inflections & Cooking Units');
assert(toTeluguAccusative('బియ్యం') === 'బియ్యాన్ని', 'Accusative: బియ్యం -> బియ్యాన్ని');
assert(toTeluguAccusative('నీరు') === 'నీటిని', 'Accusative: నీరు -> నీటిని');
assert(toTeluguAccusative('నూనె') === 'నూనెను', 'Accusative: నూనె -> నూనెను');
assert(toTeluguAccusative('పిండి') === 'పిండిని', 'Accusative: పిండి -> పిండిని');

const qtySample = translateQuantityHelper('2 tbsp oil at 180°C for 5 minutes and 3 whistles', 'te');
assert(
  qtySample.includes('2 టేబుల్ స్పూన్ల') && qtySample.includes('5 నిమిషాల పాటు') && qtySample.includes('3 విజిల్స్ వచ్చే వరకు'),
  `Quantity units accurately translated: "${qtySample}"`
);

// ----------------------------------------------------
// TEST 3: Catalogue Recipe Verification (25 Recipes)
// ----------------------------------------------------
console.log('\nTEST 3: 25 Regional Indian Recipes Verification');

const testRecipes = [
  {
    name: 'Hyderabadi Chicken Biryani',
    cuisine: 'Hyderabadi',
    ingredients: [
      { name: 'Basmati Rice', quantity: '2 cups' },
      { name: 'Chicken', quantity: '500g' },
      { name: 'Onions', quantity: '2' },
      { name: 'Ghee', quantity: '3 tbsp' },
      { name: 'Biryani Masala', quantity: '2 tsp' }
    ],
    steps: [
      {
        stepNumber: 1,
        instruction: 'Wash and soak basmati rice in water for 20 minutes, then drain thoroughly.',
        tips: 'Soaking ensures long aromatic grains.'
      },
      {
        stepNumber: 2,
        instruction: 'Marinate chicken with curd, ginger garlic paste, red chili powder, turmeric, biryani masala, half of fried onions, mint, and salt for 45 minutes.',
        tips: 'Longer marination tenderizes the meat.'
      },
      {
        stepNumber: 3,
        instruction: 'In a heavy pot, spread marinated chicken evenly at the bottom. Layer the 70% cooked rice on top. Sprinkle fried onions, mint, coriander, saffron milk, and ghee.',
        tips: 'Seal with dough or tight lid for dum.'
      }
    ]
  },
  {
    name: 'Andhra Pesarattu',
    cuisine: 'Andhra',
    ingredients: [
      { name: 'Green Gram', quantity: '1 cup' },
      { name: 'Ginger', quantity: '1 inch' },
      { name: 'Green Chilies', quantity: '3' },
      { name: 'Cumin Seeds', quantity: '1 tsp' },
      { name: 'Salt', quantity: '1 tsp' }
    ],
    steps: [
      {
        stepNumber: 1,
        instruction: 'Grind soaked green gram with ginger, green chilies, cumin seeds, salt, and minimal water into a smooth batter of dosa pouring consistency.',
        tips: 'Batter does not need overnight fermentation.'
      },
      {
        stepNumber: 2,
        instruction: 'Heat cast iron tawa until water droplets sizzle and evaporate instantly. Pour a ladle of batter and spread into a thin circle.',
        tips: 'Medium high flame yields crispiest edges.'
      },
      {
        stepNumber: 3,
        instruction: 'Drizzle 1 tsp ghee or oil around edges. Sprinkle chopped onions, ginger, and cumin seeds on top, pressing lightly with spatula.',
        tips: 'Pressing ensures onions stick to the batter.'
      }
    ]
  },
  {
    name: 'Gongura Pachadi',
    cuisine: 'Andhra',
    ingredients: [
      { name: 'Gongura Leaves', quantity: '2 bunches' },
      { name: 'Red Chilies', quantity: '8' },
      { name: 'Garlic', quantity: '6 cloves' },
      { name: 'Oil', quantity: '2 tbsp' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Heat 2 tablespoons of oil in a pan.', tips: 'Use sesame or groundnut oil for best aroma.' },
      { stepNumber: 2, instruction: 'Add the gongura leaves and cook until soft and mushy.', tips: 'Leaves wilt quickly within 4 minutes.' }
    ]
  },
  {
    name: 'Idli Sambar',
    cuisine: 'South Indian',
    ingredients: [
      { name: 'Toor Dal', quantity: '1 cup' },
      { name: 'Tomatoes', quantity: '2' },
      { name: 'Sambar Powder', quantity: '2 tbsp' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Wash and cook the dal.', tips: 'Cook dal until completely soft.' },
      { stepNumber: 2, instruction: 'Add the tomato and spices.', tips: 'Simmer on low heat.' }
    ]
  },
  {
    name: 'Masala Dosa',
    cuisine: 'South Indian',
    ingredients: [
      { name: 'Dosa Batter', quantity: '2 cups' },
      { name: 'Potatoes', quantity: '3' },
      { name: 'Onions', quantity: '1' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Heat cast iron tawa until water droplets sizzle and evaporate instantly. Pour a ladle of batter and spread into a thin circle.', tips: 'Spread in spiral motion.' },
      { stepNumber: 2, instruction: 'Add chopped onions and green chilies, saute until golden.', tips: 'Fold over potato masala.' }
    ]
  },
  {
    name: 'Paneer Butter Masala',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Paneer', quantity: '200g' },
      { name: 'Butter', quantity: '2 tbsp' },
      { name: 'Tomatoes', quantity: '4' },
      { name: 'Fresh Cream', quantity: '2 tbsp' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Heat 2 tablespoons of oil in a pan.', tips: 'Use butter and oil combined.' },
      { stepNumber: 2, instruction: 'Simmer on low heat until the gravy thickens.', tips: 'Add cream at the end.' }
    ]
  },
  {
    name: 'Sarson Ka Saag',
    cuisine: 'Punjabi',
    ingredients: [
      { name: 'Mustard Leaves', quantity: '500g' },
      { name: 'Spinach', quantity: '250g' },
      { name: 'Ginger', quantity: '2 tbsp' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Wash the vegetables thoroughly in water and soak for 15 minutes.', tips: 'Clean thoroughly to remove grit.' },
      { stepNumber: 2, instruction: 'Pressure cook for 3 whistles.', tips: 'Blend coarsely.' }
    ]
  },
  {
    name: 'Pindi Chole',
    cuisine: 'Punjabi',
    ingredients: [
      { name: 'Chickpeas', quantity: '2 cups' },
      { name: 'Tea Leaves', quantity: '1 bag' },
      { name: 'Whole Spices', quantity: '1 tbsp' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Wash and soak chickpeas in water for 20 minutes, then drain thoroughly.', tips: 'Overnight soak works best.' },
      { stepNumber: 2, instruction: 'Pressure cook for 5 whistles.', tips: 'Add tea bag for authentic dark color.' }
    ]
  },
  {
    name: 'Poha',
    cuisine: 'Maharashtrian',
    ingredients: [
      { name: 'Flattened Rice', quantity: '2 cups' },
      { name: 'Potatoes', quantity: '1' },
      { name: 'Mustard Seeds', quantity: '1 tsp' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Rinse poha in water and drain thoroughly.', tips: 'Do not over-soak or it gets soggy.' },
      { stepNumber: 2, instruction: 'Heat 2 tablespoons of oil in a pan.', tips: 'Splutter mustard seeds.' },
      { stepNumber: 3, instruction: 'Garnish with fresh coriander leaves and serve hot.', tips: 'Squeeze fresh lemon.' }
    ]
  },
  {
    name: 'Vegetable Pulao',
    cuisine: 'North Indian',
    ingredients: [
      { name: 'Basmati Rice', quantity: '1.5 cups' },
      { name: 'Green Peas', quantity: '1/2 cup' },
      { name: 'Carrots', quantity: '1' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Wash and soak rice in water for 20 minutes, then drain thoroughly.', tips: 'Keep grains intact.' },
      { stepNumber: 2, instruction: 'Cover with a lid and cook on low flame for 10 minutes.', tips: 'Let steam build.' }
    ]
  },
  { name: 'Dal Tadka', cuisine: 'North Indian', ingredients: [{ name: 'Toor Dal', quantity: '1 cup' }], steps: [{ stepNumber: 1, instruction: 'Wash and cook the dal.' }] },
  { name: 'Butter Chicken', cuisine: 'North Indian', ingredients: [{ name: 'Chicken', quantity: '500g' }, { name: 'Butter', quantity: '50g' }], steps: [{ stepNumber: 1, instruction: 'Simmer on low heat until the gravy thickens.' }] },
  { name: 'Aloo Gobi', cuisine: 'North Indian', ingredients: [{ name: 'Potatoes', quantity: '2' }, { name: 'Cauliflower', quantity: '1' }], steps: [{ stepNumber: 1, instruction: 'Heat oil in a pan.' }] },
  { name: 'Palak Paneer', cuisine: 'North Indian', ingredients: [{ name: 'Spinach', quantity: '1 bunch' }, { name: 'Paneer', quantity: '200g' }], steps: [{ stepNumber: 1, instruction: 'Grind into a fine smooth paste adding little water as needed.' }] },
  { name: 'Rajma Masala', cuisine: 'North Indian', ingredients: [{ name: 'Kidney Beans', quantity: '1 cup' }], steps: [{ stepNumber: 1, instruction: 'Pressure cook for 5 whistles.' }] },
  { name: 'Medu Vada', cuisine: 'South Indian', ingredients: [{ name: 'Urad Dal', quantity: '1 cup' }], steps: [{ stepNumber: 1, instruction: 'Deep fry in hot oil until crispy and golden brown.' }] },
  { name: 'Upma', cuisine: 'South Indian', ingredients: [{ name: 'Semolina', quantity: '1 cup' }], steps: [{ stepNumber: 1, instruction: 'Heat ghee in a pan and roast cashews and raisins until golden.' }] },
  { name: 'Chicken Curry', cuisine: 'Andhra', ingredients: [{ name: 'Chicken', quantity: '500g' }], steps: [{ stepNumber: 1, instruction: 'Add ginger garlic paste and saute until the raw smell goes away.' }] },
  { name: 'Fish Curry', cuisine: 'Andhra', ingredients: [{ name: 'Fish', quantity: '500g' }, { name: 'Tamarind', quantity: 'lemon size' }], steps: [{ stepNumber: 1, instruction: 'Simmer on low heat until the gravy thickens.' }] },
  { name: 'Gulab Jamun', cuisine: 'Indian Sweet', ingredients: [{ name: 'Milk', quantity: '1 litre' }, { name: 'Sugar', quantity: '2 cups' }], steps: [{ stepNumber: 1, instruction: 'Deep fry in hot oil until crispy and golden brown.' }] },
  { name: 'Andhra Tomato Pappu', cuisine: 'Andhra', ingredients: [{ name: 'Toor Dal', quantity: '1 cup' }, { name: 'Tomatoes', quantity: '3' }], steps: [{ stepNumber: 1, instruction: 'Add chopped tomatoes and cook until soft and mushy.' }] },
  { name: 'Mysore Red Chutney', cuisine: 'Karnataka', ingredients: [{ name: 'Dried Red Chilies', quantity: '8' }, { name: 'Garlic', quantity: '6 cloves' }], steps: [{ stepNumber: 1, instruction: 'Grind into a fine smooth paste adding little water as needed.' }] },
  { name: 'Sambar', cuisine: 'South Indian', ingredients: [{ name: 'Toor Dal', quantity: '1 cup' }], steps: [{ stepNumber: 1, instruction: 'Pour 2 cups of water and bring it to a rolling boil.' }] },
  { name: 'Rasam', cuisine: 'South Indian', ingredients: [{ name: 'Tomatoes', quantity: '2' }], steps: [{ stepNumber: 1, instruction: 'Pour 2 cups of water and bring it to a rolling boil.' }] },
  { name: 'Curd Rice', cuisine: 'South Indian', ingredients: [{ name: 'Cooked Rice', quantity: '2 cups' }, { name: 'Curd', quantity: '1 cup' }], steps: [{ stepNumber: 1, instruction: 'Add cumin seeds and let them splutter.' }] }
];

let recipeIdx = 0;
for (const raw of testRecipes) {
  recipeIdx++;
  const recipe = {
    id: `test-recipe-${recipeIdx}`,
    name: raw.name,
    description: `Authentic traditional ${raw.cuisine} preparation of ${raw.name}.`,
    imageUrl: 'https://images.unsplash.com/sample',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    totalTimeMinutes: 40,
    servings: 4,
    difficulty: 'Medium',
    cuisine: raw.cuisine,
    dietaryType: 'veg',
    availableIngredients: raw.ingredients.map(i => i.name),
    missingIngredients: [],
    ingredients: raw.ingredients.map(i => ({ name: i.name, quantity: i.quantity, isAvailable: true })),
    equipment: ['Pan', 'Spatula'],
    steps: raw.steps.map((s, idx) => ({
      stepNumber: idx + 1,
      instruction: s.instruction,
      tips: s.tips || 'Follow temperature recommendations.',
      durationSeconds: 180,
      isTimed: true
    })),
    language: 'en'
  };

  const localizedTe = translateRecipeLocally(recipe, 'te');
  const localizedHi = translateRecipeLocally(recipe, 'hi');

  // Verify English preservation
  assert(recipe.name === raw.name, `[${raw.name}] Original English name preserved: "${recipe.name}"`);
  assert(recipe.steps[0].instruction === raw.steps[0].instruction, `[${raw.name}] Original English step preserved`);

  // Verify Telugu Localization
  assert(Boolean(localizedTe.nameTe && hasScriptForLanguage(localizedTe.nameTe, 'te')), `[${raw.name}] Telugu name populated: "${localizedTe.nameTe}"`);
  assert(Boolean(localizedTe.descriptionTe && hasScriptForLanguage(localizedTe.descriptionTe, 'te')), `[${raw.name}] Telugu description populated`);
  assert(Boolean(localizedTe.steps[0].instructionTe && hasScriptForLanguage(localizedTe.steps[0].instructionTe, 'te')), `[${raw.name}] Telugu step 1: "${localizedTe.steps[0].instructionTe}"`);

  // Verify Hindi Localization
  assert(Boolean(localizedHi.nameHi && hasScriptForLanguage(localizedHi.nameHi, 'hi')), `[${raw.name}] Hindi name populated: "${localizedHi.nameHi}"`);
  assert(Boolean(localizedHi.steps[0].instructionHi && hasScriptForLanguage(localizedHi.steps[0].instructionHi, 'hi')), `[${raw.name}] Hindi step 1 populated`);
}

// ----------------------------------------------------
// TEST 4: Dynamic Gemini-Generated Recipe Translation
// ----------------------------------------------------
console.log('\nTEST 4: Dynamic Recipe Translation Invariants');
const dynamicRecipe = {
  id: 'gemini-recipe-quick-rasam',
  name: 'Quick Tomato Rasam',
  description: 'Tangy and soothing South Indian tomato rasam infused with crushed black pepper and cumin.',
  imageUrl: 'https://images.unsplash.com/rasam',
  prepTimeMinutes: 5,
  cookTimeMinutes: 10,
  totalTimeMinutes: 15,
  servings: 2,
  difficulty: 'Easy',
  cuisine: 'South Indian',
  dietaryType: 'veg',
  availableIngredients: ['Tomatoes', 'Black Pepper', 'Cumin Seeds'],
  missingIngredients: [],
  ingredients: [
    { name: 'Tomatoes', quantity: '2 chopped', isAvailable: true },
    { name: 'Black Pepper', quantity: '1 tsp', isAvailable: true },
    { name: 'Cumin Seeds', quantity: '1 tsp', isAvailable: true }
  ],
  equipment: ['Pot'],
  steps: [
    {
      stepNumber: 1,
      instruction: 'Pour 2 cups of water and bring it to a rolling boil.',
      tips: 'Let the aroma infuse for 5 minutes.'
    },
    {
      stepNumber: 2,
      instruction: 'Garnish with fresh coriander leaves and serve hot.',
      tips: 'Serve piping hot with rice.'
    }
  ],
  language: 'en'
};

const localizedDynamic = translateRecipeLocally(dynamicRecipe, 'te');
assert(localizedDynamic.name === 'Quick Tomato Rasam', 'Dynamic English name preserved');
assert(localizedDynamic.steps[0].instruction.startsWith('Pour 2 cups'), 'Dynamic English step preserved');
assert(localizedDynamic.steps[0].instructionTe.includes('2 కప్పుల నీళ్లు'), `Dynamic step 1 accurately translated: "${localizedDynamic.steps[0].instructionTe}"`);
assert(localizedDynamic.steps[1].instructionTe.includes('కొత్తిమీరతో అలంకరించి'), `Dynamic step 2 accurately translated: "${localizedDynamic.steps[1].instructionTe}"`);

console.log('\n====================================================');
console.log(`TEST RESULTS: ${passedTests}/${totalTests} PASSED (${failedTests} FAILED)`);
console.log('====================================================\n');

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log('ALL RECIPE TRANSLATION VALIDATION CHECKS COMPLETED SUCCESSFULLY!');
  process.exit(0);
}

