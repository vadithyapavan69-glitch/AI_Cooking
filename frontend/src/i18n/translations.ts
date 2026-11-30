export type SupportedLanguage = 'en' | 'te' | 'hi';

export interface TranslationDictionary {
  // Navigation
  navHome: string;
  navDiscover: string;
  navCook: string;
  navSaved: string;
  navVault: string;
  navFridge: string;
  navPlanner: string;
  navGrocery: string;

  // Header & Brand
  brandTitle: string;
  brandSubtitle: string;
  introSlogan: string;
  online: string;
  offline: string;
  offlineBanner: string;
  openVault: string;
  muteVoice: string;
  unmuteVoice: string;

  // Home Screen
  welcomeTitle: string;
  welcomeSubtitle: string;
  cookWithMyIngredients: string;
  cookWithIngredientsDesc: string;
  searchRecipesPlaceholder: string;
  trendingRecipes: string;
  topRatedByHomeCooks: string;
  topRatedSubtitle: string;
  popularThisWeek: string;
  quickMeals: string;
  quickMealsSubtitle: string;
  curatedDemoTag: string;
  communityReviewsTag: string;
  noReviewsYet: string;
  refreshRecommendations: string;

  // Indian Food Catalogue & Regional Filters
  catalogueTitle: string;
  catalogueSubtitle: string;
  pantryMatchedTitle: string;
  pantryMatchedSubtitle: string;
  matchPercent: string;
  missingItems: string;
  allAvailable: string;
  allRegions: string;
  southIndian: string;
  northIndian: string;
  westIndian: string;
  eastNeIndian: string;
  allCategories: string;
  categoryRiceBiryani: string;
  categoryCurryDal: string;
  categoryBreakfast: string;
  categoryBreadRoti: string;
  categorySnacks: string;
  categorySweets: string;
  categorySeafood: string;
  dietVeg: string;
  dietNonVeg: string;
  dietVegan: string;
  dietEgg: string;
  dietChicken: string;
  dietMutton: string;
  dietFish: string;
  mealBreakfast: string;
  mealLunch: string;
  mealDinner: string;
  mealSnack: string;
  filterByRegion: string;
  filterByCategory: string;
  filterByDiet: string;
  resultsFound: string;
  clearFilters: string;

  // Recipe Selection Wizard
  wizardTitle: string;
  wizardSubtitle: string;
  wizardStepIndicator: string;
  wizardStep1Heading: string;
  wizardStep1Subtitle: string;
  wizardStep2Heading: string;
  wizardStep2Subtitle: string;
  wizardStep3Heading: string;
  wizardStep3Subtitle: string;
  wizardStep4Heading: string;
  wizardStep4Subtitle: string;
  wizardBack: string;
  wizardContinue: string;
  wizardFindRecipes: string;
  wizardReset: string;
  wizardDishesCountBadge: string;
  wizardNoResultsTitle: string;
  wizardNoResultsDesc: string;
  wizardChangeFilters: string;
  wizardCategoryNotAvailable: string;
  wizardDishesFoundSummary: string;
  wizardVeganExcludedNote: string;
  wizardVegDesc: string;
  wizardNonVegDesc: string;
  wizardVeganDesc: string;
  wizardSelectOptionPrompt: string;

  // Discover Screen
  discoverTitle: string;
  discoverSubtitle: string;
  ingredientInputPlaceholder: string;
  addIngredientBtn: string;
  yourIngredients: string;
  clearAll: string;
  quickAdditions: string;
  scanFridgePantry: string;
  voiceDictation: string;
  listeningVoice: string;
  listeningPrompt: string;
  dietaryPreferencesTitle: string;
  allDiet: string;
  vegDiet: string;
  nonVegDiet: string;
  healthyDiet: string;
  servingsTitle: string;
  allergiesTitle: string;
  allergiesPlaceholder: string;
  equipmentTitle: string;
  findRecipesBtn: string;
  findRecipesBtnCount: string;
  creatingRecipesLoading: string;
  samplePantryBtn: string;
  recipeSuggestionsTitle: string;
  availableIngredientsCount: string;
  missingIngredientsCount: string;
  offlineAiNotice: string;
  emptyIngredientsWarning: string;

  // Recipe Card & Details
  prepTime: string;
  cookTime: string;
  totalTime: string;
  servings: string;
  difficulty: string;
  easy: string;
  medium: string;
  hard: string;
  viewRecipe: string;
  startCooking: string;
  cookNow: string;
  saveRecipe: string;
  savedOffline: string;
  availableOffline: string;
  equipmentNeeded: string;
  ingredientsList: string;
  cookingSteps: string;
  safetyNotes: string;
  servingAdjustment: string;
  scaleServingsHelp: string;
  cookingVideoTitle: string;
  cookingVideoUnavailable: string;
  watchCookingVideo: string;
  cookingVideoAvailable: string;
  cookingVisualTitle: string;
  subStepLabel: string;
  playVisual: string;
  pauseVisual: string;
  replayVisual: string;
  nextSubStep: string;
  prevSubStep: string;
  switch3D: string;
  switchVideo: string;
  fullscreen: string;
  exitFullscreen: string;
  procedural3DNotice: string;
  webglFallbackNotice: string;

  // Cook Mode Screen
  cookingModeTitle: string;
  chooseRecipeToCook: string;
  noActiveRecipePrompt: string;
  pickFromSaved: string;
  pickFromDiscover: string;
  stepCounter: string;
  currentStepInstruction: string;
  ingredientsUsedThisStep: string;
  chefTip: string;
  upNextStep: string;
  timeRemaining: string;
  stepTimer: string;
  manualActionNoTimer: string;
  startTimer: string;
  pauseTimer: string;
  resumeTimer: string;
  restartStep: string;
  nextStep: string;
  previousStep: string;
  repeatInstruction: string;
  confirmVisualJudgment: string;
  visualJudgmentPrompt: string;
  visualJudgmentConfirmed: string;
  foodSafetyNotice: string;
  stepTimerCompleteNotification: string;
  exitCookingTitle: string;
  exitCookingMessage: string;
  keepCooking: string;
  yesExit: string;
  cookingCompleteTitle: string;
  cookingCompleteMessage: string;
  rateThisRecipeBtn: string;
  backToHome: string;

  // Saved / Vault Screen
  vaultTitle: string;
  vaultSubtitle: string;
  offlineAssuranceTitle: string;
  offlineAssuranceDesc: string;
  searchSavedPlaceholder: string;
  vaultEmptyTitle: string;
  vaultEmptyDesc: string;
  removeSavedConfirm: string;
  removedFromVault: string;

  // Reviews & Ratings
  ratingsAndReviewsTitle: string;
  averageRatingLabel: string;
  basedOnReviews: string;
  writeReviewTitle: string;
  yourRating: string;
  yourReviewPlaceholder: string;
  submitReviewBtn: string;
  submittingReview: string;
  anonymousUserNotice: string;
  noReviewsState: string;
  reviewSuccessMessage: string;
  alreadyReviewedError: string;
  ratingRequiredError: string;
  commentLengthError: string;
  anonymousHomeCook: string;
  demoReviewTag: string;
  localUserReviewTag: string;
  localStorageDisclaimer: string;
  browseAllDishes: string;
  browseAllDishesSubtitle: string;
  showMoreRecipes: string;
  viewAllRecipes: string;

  // Common & Errors
  errorTitle: string;
  networkError: string;
  close: string;
  done: string;
}

export const translations: Record<SupportedLanguage, TranslationDictionary> = {
  en: {
    // Navigation
    navHome: 'Home',
    navDiscover: 'Ingredients',
    navCook: 'Cook',
    navSaved: 'Saved',
    navVault: 'Vault',
    navFridge: 'Fridge',
    navPlanner: 'Meal Plan',
    navGrocery: 'Grocery',

    // Header & Brand
    brandTitle: 'AI MANTRA',
    brandSubtitle: 'Cooking Assistant',
    introSlogan: 'Your kitchen, your ingredients, your personal AI chef.',
    online: 'Online',
    offline: 'Offline Mode',
    offlineBanner: 'Offline Mode — Saved recipes, step timers & audio work 100% offline.',
    openVault: 'Vault',
    muteVoice: 'Mute cooking voice',
    unmuteVoice: 'Unmute cooking voice',

    // Home Screen
    welcomeTitle: 'Namaste & Welcome!',
    welcomeSubtitle: 'Turn whatever is in your fridge into memorable, chef-crafted meals.',
    cookWithMyIngredients: 'Cook with My Ingredients',
    cookWithIngredientsDesc: 'Tell AI MANTRA what you have, or snap a photo of your fridge.',
    searchRecipesPlaceholder: 'Search dishes, cuisines, or ingredients...',
    trendingRecipes: 'Trending Recipes',
    topRatedByHomeCooks: 'Top Rated by Home Cooks',
    topRatedSubtitle: 'Community favorites ranked by genuine ratings & reviews.',
    popularThisWeek: 'Popular This Week',
    quickMeals: 'Quick Meals (< 25 mins)',
    quickMealsSubtitle: 'Speedy, high-flavor recipes ready in a flash.',
    curatedDemoTag: 'Curated Classic',
    communityReviewsTag: 'Community Tested',
    noReviewsYet: 'No community reviews yet. Rate a recipe to start the rankings!',
    refreshRecommendations: 'Refresh recommendations',

    // Indian Food Catalogue & Regional Filters
    catalogueTitle: 'Indian Food Catalogue (100+ Authentic Dishes)',
    catalogueSubtitle: 'Explore authentic dishes from Andhra, Telangana, Punjab, Bengal, Maharashtra & more',
    pantryMatchedTitle: 'Cook with Your Pantry Ingredients',
    pantryMatchedSubtitle: 'Recipes matching what you have on hand with missing ingredient alerts',
    matchPercent: '% Match',
    missingItems: 'Missing',
    allAvailable: 'All Ingredients Available!',
    allRegions: 'All India',
    southIndian: 'South Indian',
    northIndian: 'North Indian',
    westIndian: 'West Indian',
    eastNeIndian: 'East & Northeast',
    allCategories: 'All Dishes',
    categoryRiceBiryani: 'Rice & Biryani',
    categoryCurryDal: 'Curry & Dal',
    categoryBreakfast: 'Breakfast & Tiffin',
    categoryBreadRoti: 'Roti & Bread',
    categorySnacks: 'Snacks & Street Food',
    categorySweets: 'Sweets & Desserts',
    categorySeafood: 'Fish & Seafood',
    dietVeg: 'Veg',
    dietNonVeg: 'Non-Veg',
    dietVegan: 'Vegan',
    dietEgg: 'Egg',
    dietChicken: 'Chicken',
    dietMutton: 'Mutton',
    dietFish: 'Fish',
    mealBreakfast: 'Breakfast',
    mealLunch: 'Lunch',
    mealDinner: 'Dinner',
    mealSnack: 'Snacks',
    filterByRegion: 'Filter by Region',
    filterByCategory: 'Filter by Dish Type',
    filterByDiet: 'Diet',
    resultsFound: 'dishes found',
    clearFilters: 'Reset Filters',

    // Recipe Selection Wizard
    wizardTitle: 'Find Your Perfect Recipe',
    wizardSubtitle: "Let's find something delicious to cook.",
    wizardStepIndicator: 'Step {current} of {total}',
    wizardStep1Heading: 'What are you craving?',
    wizardStep1Subtitle: 'Choose your meal for today',
    wizardStep2Heading: "What's your food preference?",
    wizardStep2Subtitle: 'Select your dietary preference',
    wizardStep3Heading: "Which region's food do you love?",
    wizardStep3Subtitle: 'Explore authentic regional cuisines with live counts',
    wizardStep4Heading: 'What would you like to cook?',
    wizardStep4Subtitle: 'Choose a category compatible with your choices',
    wizardBack: 'Back',
    wizardContinue: 'Continue',
    wizardFindRecipes: 'Find My Recipes',
    wizardReset: 'Reset Filters',
    wizardDishesCountBadge: '{count} dishes',
    wizardNoResultsTitle: 'No Matching Recipes Found',
    wizardNoResultsDesc: 'No recipes match this combination of meal, preference, region, and category. Try adjusting your selections or resetting filters.',
    wizardChangeFilters: 'Change Selections',
    wizardCategoryNotAvailable: 'Not available for this selection',
    wizardDishesFoundSummary: '{count} matching recipes found',
    wizardVeganExcludedNote: 'Excludes all animal products (dairy, eggs, meat, fish)',
    wizardVegDesc: 'Traditional plant-based & dairy dishes (no meat, fish, or eggs)',
    wizardNonVegDesc: 'Dishes with chicken, mutton, seafood, fish, or eggs',
    wizardVeganDesc: '100% plant-based (excludes dairy, eggs, meat, fish, and ghee)',
    wizardSelectOptionPrompt: 'Please select an option to continue',

    // Discover Screen
    discoverTitle: 'Discover Recipes',
    discoverSubtitle: 'Add your available ingredients and let AI design the perfect recipe.',
    ingredientInputPlaceholder: 'Type an ingredient (e.g., tomatoes, rice, eggs)...',
    addIngredientBtn: 'Add',
    yourIngredients: 'YOUR INGREDIENTS',
    clearAll: 'Clear all',
    quickAdditions: 'QUICK PANTRY ADDITIONS',
    scanFridgePantry: 'Scan Fridge / Pantry',
    voiceDictation: 'Speak Ingredients',
    listeningVoice: 'Listening...',
    listeningPrompt: 'Speak now — dictating items into your ingredients list...',
    dietaryPreferencesTitle: 'Dietary Preference',
    allDiet: 'All',
    vegDiet: 'Vegetarian',
    nonVegDiet: 'Non-Vegetarian',
    healthyDiet: 'Healthy / Low Cal',
    servingsTitle: 'Servings',
    allergiesTitle: 'Allergies & Exclusions (Optional)',
    allergiesPlaceholder: 'e.g. peanuts, gluten, dairy (optional)...',
    equipmentTitle: 'Available Equipment',
    findRecipesBtn: 'Find Recipes',
    findRecipesBtnCount: 'Find Recipes ({count})',
    creatingRecipesLoading: 'Chef is crafting recipes...',
    samplePantryBtn: '✨ Try with sample pantry ingredients',
    recipeSuggestionsTitle: 'Recipe Suggestions for You',
    availableIngredientsCount: '{count} available',
    missingIngredientsCount: '{count} missing',
    offlineAiNotice: 'Creating new AI recipes requires internet connection. Reopen saved recipes in Vault while offline!',
    emptyIngredientsWarning: 'Please add at least one ingredient to discover recipes.',

    // Recipe Card & Details
    prepTime: 'Prep',
    cookTime: 'Cook',
    totalTime: 'Total',
    servings: 'Servings',
    difficulty: 'Difficulty',
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    viewRecipe: 'View Recipe',
    startCooking: 'Start Cooking',
    cookNow: 'Cook Now',
    saveRecipe: 'Save',
    savedOffline: 'Saved',
    availableOffline: 'Available Offline',
    equipmentNeeded: 'Equipment Needed',
    ingredientsList: 'Ingredients & Quantities',
    cookingSteps: 'Cooking Instructions',
    safetyNotes: 'Kitchen Safety Notes',
    servingAdjustment: 'Adjust Servings',
    scaleServingsHelp: 'Ingredient quantities scale automatically when you change portions.',
    cookingVideoTitle: 'Cooking Video',
    cookingVideoUnavailable: 'Cooking video coming soon.',
    watchCookingVideo: 'Watch Cooking Video',
    cookingVideoAvailable: 'Cooking Video Available',
    cookingVisualTitle: '3D Cooking Visual Guide',
    subStepLabel: 'Sub-Step',
    playVisual: 'Play Visual',
    pauseVisual: 'Pause',
    replayVisual: 'Replay Visual',
    nextSubStep: 'Next Action',
    prevSubStep: 'Prev Action',
    switch3D: '3D Animation',
    switchVideo: 'Video Guide',
    fullscreen: 'Fullscreen',
    exitFullscreen: 'Exit Fullscreen',
    procedural3DNotice: 'Real-time 3D Cooking Animation (Procedural)',
    webglFallbackNotice: '3D preview not supported on this device. Showing step illustration.',

    // Cook Mode Screen
    cookingModeTitle: 'GUIDED COOKING MODE',
    chooseRecipeToCook: 'Select a Recipe to Cook',
    noActiveRecipePrompt: 'Pick a recipe from your saved Vault, or discover fresh ones with your ingredients.',
    pickFromSaved: 'Open Saved Vault',
    pickFromDiscover: 'Find New Recipe',
    stepCounter: 'STEP {current} OF {total}',
    currentStepInstruction: 'Current Instruction',
    ingredientsUsedThisStep: 'Ingredients for this step:',
    chefTip: 'Chef Tip',
    upNextStep: 'Up Next (Step {next}):',
    timeRemaining: 'Time Remaining',
    stepTimer: 'Step Timer',
    manualActionNoTimer: 'Manual Action — No timer needed',
    startTimer: 'Start Timer',
    pauseTimer: 'Pause Timer',
    resumeTimer: 'Resume Timer',
    restartStep: 'Restart Step',
    nextStep: 'Next Step',
    previousStep: 'Previous',
    repeatInstruction: 'Repeat Voice',
    confirmVisualJudgment: 'Confirm Visual Doneness',
    visualJudgmentPrompt: 'Please verify visually (e.g. golden brown, fragrant, or tender) before moving forward.',
    visualJudgmentConfirmed: 'Doneness Verified ✓',
    foodSafetyNotice: 'Note: Always ensure foods reach safe internal temperatures. Timers are culinary guidelines.',
    stepTimerCompleteNotification: 'Timer complete! Ready for the next instruction.',
    exitCookingTitle: 'Exit Cooking Mode?',
    exitCookingMessage: 'Your current step timer will stop. You can resume anytime from the recipe details.',
    keepCooking: 'Keep Cooking',
    yesExit: 'Yes, Exit',
    cookingCompleteTitle: 'Congratulations!',
    cookingCompleteMessage: 'Your meal is freshly cooked and ready to serve. Enjoy your culinary creation!',
    rateThisRecipeBtn: 'Rate & Review Recipe',
    backToHome: 'Back to Home',

    // Saved / Vault Screen
    vaultTitle: 'My Recipe Vault',
    vaultSubtitle: '{count} recipes stored locally in IndexedDB',
    offlineAssuranceTitle: '100% Offline Culinary Vault',
    offlineAssuranceDesc: 'All ingredients, scaled measurements, step-by-step instructions, and precision timers are stored locally on your device.',
    searchSavedPlaceholder: 'Search saved recipes or ingredients...',
    vaultEmptyTitle: 'Your Vault is Empty',
    vaultEmptyDesc: 'Save recipes from Home or Discover so you can follow them anytime, with or without internet.',
    removeSavedConfirm: 'Remove "{name}" from your offline Vault?',
    removedFromVault: 'Recipe removed from Vault.',

    // Reviews & Ratings
    ratingsAndReviewsTitle: 'Ratings & Reviews',
    averageRatingLabel: 'Average Rating',
    basedOnReviews: 'based on {count} reviews',
    writeReviewTitle: 'Rate this recipe',
    yourRating: 'Your Rating:',
    yourReviewPlaceholder: 'Share tips, seasoning adjustments, or how it turned out...',
    submitReviewBtn: 'Submit Review',
    submittingReview: 'Submitting...',
    anonymousUserNotice: 'Reviews are posted anonymously from this device to help the community discover top recipes.',
    noReviewsState: 'Be the first home cook to review this recipe!',
    reviewSuccessMessage: 'Thank you! Your rating and review have been recorded.',
    alreadyReviewedError: 'You have already reviewed this recipe. Edit your existing review instead.',
    ratingRequiredError: 'Please select a star rating from 1 to 5.',
    commentLengthError: 'Review must be at least 3 characters long.',
    anonymousHomeCook: 'Home Cook',
    demoReviewTag: 'Sample Review (Seed Data)',
    localUserReviewTag: 'Your Local Review (This Device)',
    localStorageDisclaimer: 'Local Device Storage: Reviews you submit are saved locally on your device/server and calculate your personal recipe rankings and Bayesian favorites. They are not shared across a public global cloud.',
    browseAllDishes: 'Explore Complete Indian Catalogue',
    browseAllDishesSubtitle: 'Authentic regional recipes ready for 100% offline guided cooking',
    showMoreRecipes: 'Show More Recipes',
    viewAllRecipes: 'View All Recipes',

    // Common & Errors
    errorTitle: 'Notice',
    networkError: 'Unable to reach backend server. Please verify your connection.',
    close: 'Close',
    done: 'Done'
  },

  te: {
    // Navigation
    navHome: 'హోమ్',
    navDiscover: 'పదార్థాలు',
    navCook: 'వంట',
    navSaved: 'సేవ్ చేసినవి',
    navVault: 'వాల్ట్',
    navFridge: 'ఫ్రిడ్జ్',
    navPlanner: 'మీల్ ప్లాన్',
    navGrocery: 'సరుకులు',

    // Header & Brand
    brandTitle: 'AI మంత్ర',
    brandSubtitle: 'వంటల సహాయకుడు',
    introSlogan: 'మీ వంటగది, మీ పదార్థాలు, మీ వ్యక్తిగత AI చెఫ్.',
    online: 'ఆన్‌లైన్',
    offline: 'ఆఫ్‌లైన్ మోడ్',
    offlineBanner: 'ఆఫ్‌లైన్ మోడ్ — సేవ్ చేసిన వంటకాలు, టైమర్లు మరియు వాయిస్ 100% ఆఫ్‌లైన్‌లో పనిచేస్తాయి.',
    openVault: 'వాల్ట్',
    muteVoice: 'వాయిస్ ఆపు',
    unmuteVoice: 'వాయిస్ ఆన్ చేయి',

    // Home Screen
    welcomeTitle: 'నమస్కారం! స్వాగతం',
    welcomeSubtitle: 'మీ వంటగదిలోని పదార్థాలతోనే ఘుమఘుమలాడే రుచికరమైన వంటలు తయారుచేయండి.',
    cookWithMyIngredients: 'నా పదార్థాలతో వండండి',
    cookWithIngredientsDesc: 'మీ దగ్గర ఉన్న పదార్థాలను టైప్ చేయండి లేదా ఫ్రిజ్ ఫోటో తీయండి.',
    searchRecipesPlaceholder: 'వంటకం పేరు లేదా పదార్థాలను వెతకండి...',
    trendingRecipes: 'ట్రెండింగ్ వంటకాలు',
    topRatedByHomeCooks: 'ఇంటి వంటకాలలో అత్యుత్తమ రేటింగ్',
    topRatedSubtitle: 'నిజమైన వినియోగదారుల రేటింగ్‌ల ఆధారంగా సిఫార్సులు.',
    popularThisWeek: 'ఈ వారం ప్రజాదరణ పొందినవి',
    quickMeals: 'త్వరిత భోజనాలు (< 25 నిమిషాలు)',
    quickMealsSubtitle: 'చిటికెలో తయారయ్యే వేడివేడి రుచికరమైన వంటకాలు.',
    curatedDemoTag: 'ప్రత్యేక వంటకం',
    communityReviewsTag: 'ప్రజల ఆదరణ',
    noReviewsYet: 'ఇంకా సమీక్షలు లేవు. మీరే మొదట రేటింగ్ ఇవ్వండి!',
    refreshRecommendations: 'సిఫార్సులు రిఫ్రెష్ చేయండి',

    // Indian Food Catalogue & Regional Filters
    catalogueTitle: 'భారతీయ వంటకాల సమాహారం (100+ రుచులు)',
    catalogueSubtitle: 'ఆంధ్ర, తెలంగాణ, పంజాబ్, బెంగాల్, మహారాష్ట్ర ప్రాంతీయ వంటకాలను అన్వేషించండి',
    pantryMatchedTitle: 'మీ దగ్గరున్న పదార్థాలతో చేసుకోగల వంటకాలు',
    pantryMatchedSubtitle: 'మీ కిచెన్ లోని వస్తువుల ఆధారంగా సరిపోయే వంటకాలు',
    matchPercent: '% సరిపోలింది',
    missingItems: 'కావాల్సినవి',
    allAvailable: 'అన్ని వస్తువులు సిద్ధంగా ఉన్నాయి!',
    allRegions: 'అన్ని ప్రాంతాలు',
    southIndian: 'దక్షిణ భారతదేశం',
    northIndian: 'ఉత్తర భారతదేశం',
    westIndian: 'పశ్చిమ భారతదేశం',
    eastNeIndian: 'తూర్పు & ఈశాన్య',
    allCategories: 'అన్ని వంటకాలు',
    categoryRiceBiryani: 'అన్నం & బిర్యానీ',
    categoryCurryDal: 'కూరలు & పప్పు',
    categoryBreakfast: 'అల్పాహారం & టిఫిన్లు',
    categoryBreadRoti: 'రొట్టెలు & పూరీ',
    categorySnacks: 'స్నాక్స్ & చాట్',
    categorySweets: 'తీపి పదార్థాలు',
    categorySeafood: 'చేపలు & సీఫుడ్',
    dietVeg: 'శాకాహారం',
    dietNonVeg: 'మాంసాహారం',
    dietVegan: 'వీగన్',
    dietEgg: 'గుడ్డు',
    dietChicken: 'కోడిమాంసం',
    dietMutton: 'మటన్',
    dietFish: 'చేపలు',
    mealBreakfast: 'అల్పాహారం',
    mealLunch: 'మధ్యాహ్న భోజనం',
    mealDinner: 'రాత్రి భోజనం',
    mealSnack: 'స్నాక్స్',
    filterByRegion: 'ప్రాంతం వారీగా',
    filterByCategory: 'వంటకం రకం',
    filterByDiet: 'ఆహార శైలి',
    resultsFound: 'వంటకాలు లభించాయి',
    clearFilters: 'ఫిల్టర్లు రీసెట్ చేయండి',

    // Recipe Selection Wizard
    wizardTitle: 'మీకు నచ్చిన ఉత్తమ వంటకాన్ని ఎంచుకోండి',
    wizardSubtitle: 'వండడానికి రుచికరమైన వంటకాన్ని వెతుకుదాం.',
    wizardStepIndicator: 'దశ {current} / {total}',
    wizardStep1Heading: 'మీరు ఏమి తినాలనుకుంటున్నారు?',
    wizardStep1Subtitle: 'ఈ పూట భోజనాన్ని ఎంచుకోండి',
    wizardStep2Heading: 'మీ ఆహార ప్రాధాన్యత ఏమిటి?',
    wizardStep2Subtitle: 'శాకాహారం, మాంసాహారం లేదా వీగన్ ఎంచుకోండి',
    wizardStep3Heading: 'మీకు ఏ ప్రాంతపు వంటకాలంటే ఇష్టం?',
    wizardStep3Subtitle: 'ప్రామాణిక ప్రాంతీయ వంటకాలను లైవ్ లెక్కలతో అన్వేషించండి',
    wizardStep4Heading: 'మీరు ఏ రకమైన వంటకం చేయాలనుకుంటున్నారు?',
    wizardStep4Subtitle: 'మీ ఎంపికలకు సరిపోయే వంటక శ్రేణిని ఎంచుకోండి',
    wizardBack: 'వెనుకకు',
    wizardContinue: 'కొనసాగించు',
    wizardFindRecipes: 'నా వంటకాలను కనుగొనండి',
    wizardReset: 'ఫిల్టర్లు రీసెట్ చేయండి',
    wizardDishesCountBadge: '{count} వంటకాలు',
    wizardNoResultsTitle: 'సరిపోయే వంటకాలు ఏవీ దొరకలేదు',
    wizardNoResultsDesc: 'మీరు ఎంచుకున్న భోజనం, ఆహార శైలి, ప్రాంతం మరియు రకానికి సరిపోయే వంటకాలు లభించలేదు. దయచేసి ఎంపికలను మార్చండి లేదా రీసెట్ చేయండి.',
    wizardChangeFilters: 'ఎంపికలను మార్చండి',
    wizardCategoryNotAvailable: 'ఈ ఎంపికకు అందుబాటులో లేదు',
    wizardDishesFoundSummary: '{count} సరిపోలిన వంటకాలు లభించాయి',
    wizardVeganExcludedNote: 'జంతు ఉత్పత్తులు (పాలు, పెరుగు, నెయ్యి, గుడ్లు, మాంసం, చేపలు) లేనివి',
    wizardVegDesc: 'సాంప్రదాయ శాకాహారం (పాలు, నెయ్యితో కూడినవి; మాంసం, గుడ్లు ఉండవు)',
    wizardNonVegDesc: 'కోడిమాంసం, మటన్, చేపలు, రొయ్యలు లేదా గుడ్లతో చేసిన వంటకాలు',
    wizardVeganDesc: '100% వృక్షాహారం (పాలు, నెయ్యి, గుడ్లు, మాంసం లేనివి)',
    wizardSelectOptionPrompt: 'ముందుకు వెళ్లడానికి దయచేసి ఒక ఎంపికను ఎంచుకోండి',

    // Discover Screen
    discoverTitle: 'వంటకాలను కనుగొనండి',
    discoverSubtitle: 'మీ పదార్థాలను జోడించండి, AI మీ కోసం ఉత్తమ వంటకాలను రూపొందిస్తుంది.',
    ingredientInputPlaceholder: 'పదార్థం పేరు నమోదు చేయండి (ఉదా: టమాటాలు, బియ్యం, గుడ్లు)...',
    addIngredientBtn: 'జోడించు',
    yourIngredients: 'మీ పదార్థాలు',
    clearAll: 'అన్నీ తొలగించు',
    quickAdditions: 'త్వరిత ఎంపికలు',
    scanFridgePantry: 'ఫోటో స్కాన్ చేయండి',
    voiceDictation: 'మాట్లాడి చెప్పండి',
    listeningVoice: 'వింటున్నాము...',
    listeningPrompt: 'మాట్లాడండి — మీ పదార్థాలు జాబితాలో చేర్చబడుతున్నాయి...',
    dietaryPreferencesTitle: 'ఆహార ప్రాధాన్యత',
    allDiet: 'అన్నీ',
    vegDiet: 'శాకాహారం',
    nonVegDiet: 'మాంసాహారం',
    healthyDiet: 'ఆరోగ్యకరమైనవి',
    servingsTitle: 'ఎంతమందికి (సర్వింగ్స్)',
    allergiesTitle: 'అలర్జీలు / నిషేధాలు (ఐచ్ఛికం)',
    allergiesPlaceholder: 'ఉదా: వేరుశెనగ, పాలు, గ్లూటెన్...',
    equipmentTitle: 'అందుబాటులో ఉన్న పాత్రలు',
    findRecipesBtn: 'వంటకాలు కనుగొనండి',
    findRecipesBtnCount: 'వంటకాలు కనుగొనండి ({count})',
    creatingRecipesLoading: 'చెఫ్ వంటకాలను రూపొందిస్తున్నారు...',
    samplePantryBtn: '✨ సాధారణ పదార్థాలతో ప్రయత్నించండి',
    recipeSuggestionsTitle: 'మీ కోసం ప్రత్యేక వంటకాలు',
    availableIngredientsCount: '{count} అందుబాటులో ఉన్నాయి',
    missingIngredientsCount: '{count} కావాల్సినవి',
    offlineAiNotice: 'కొత్త AI వంటకాల కోసం ఇంటర్నెట్ అవసరం. ఆఫ్‌లైన్‌లో వాల్ట్ నుండి వండండి!',
    emptyIngredientsWarning: 'దయచేసి కనీసం ఒక పదార్థాన్ని నమోదు చేయండి.',

    // Recipe Card & Details
    prepTime: 'తయారీ',
    cookTime: 'వంట',
    totalTime: 'మొత్తం',
    servings: 'సర్వింగ్స్',
    difficulty: 'స్థాయి',
    easy: 'సులభం',
    medium: 'మధ్యస్థం',
    hard: 'కఠినం',
    viewRecipe: 'వివరాలు చూడండి',
    startCooking: 'వండడం ప్రారంభించండి',
    cookNow: 'ఇప్పుడే వండండి',
    saveRecipe: 'సేవ్ చేయి',
    savedOffline: 'సేవ్ అయింది',
    availableOffline: 'ఆఫ్‌లైన్‌లో లభ్యం',
    equipmentNeeded: 'కావాల్సిన పాత్రలు',
    ingredientsList: 'పదార్థాలు & కొలతలు',
    cookingSteps: 'వంట తయారీ విధానం',
    safetyNotes: 'వంటగది భద్రతా సూచనలు',
    servingAdjustment: 'పరిమాణం మార్చండి',
    scaleServingsHelp: 'వ్యక్తుల సంఖ్య మారినప్పుడు పదార్థాల కొలతలు స్వయంచాలకంగా మారుతాయి.',
    cookingVideoTitle: 'వంట వీడియో',
    cookingVideoUnavailable: 'వంట వీడియో త్వరలో రానుంది.',
    watchCookingVideo: 'వంట వీడియో చూడండి',
    cookingVideoAvailable: 'వంట వీడియో అందుబాటులో ఉంది',
    cookingVisualTitle: '3D వంట దృశ్య గైడ్',
    subStepLabel: 'ఉప-దశ',
    playVisual: 'విజువల్ ప్లే',
    pauseVisual: 'పాజ్',
    replayVisual: 'మళ్లీ చూపించు',
    nextSubStep: 'తదుపరి చర్య',
    prevSubStep: 'మునుపటి చర్య',
    switch3D: '3D యానిమేషన్',
    switchVideo: 'వీడియో గైడ్',
    fullscreen: 'పూర్తి స్క్రీన్',
    exitFullscreen: 'సాధారణ స్క్రీన్',
    procedural3DNotice: 'రియల్-టైమ్ 3D వంట యానిమేషన్ (ప్రొసీజరల్)',
    webglFallbackNotice: 'ఈ పరికరంలో 3D అందుబాటులో లేదు. దృశ్య చిత్రం చూపబడుతోంది.',

    // Cook Mode Screen
    cookingModeTitle: 'ప్రత్యక్ష వంట మార్గదర్శి',
    chooseRecipeToCook: 'వండడానికి ఒక వంటకాన్ని ఎంచుకోండి',
    noActiveRecipePrompt: 'వాల్ట్ నుండి లేదా డిస్కవర్ నుండి ఒక వంటకాన్ని ఎంచుకోండి.',
    pickFromSaved: 'వాల్ట్ తెరవండి',
    pickFromDiscover: 'కొత్త వంటకం వెతకండి',
    stepCounter: 'దశ {current} / మొత్తం {total}',
    currentStepInstruction: 'ప్రస్తుత సూచన',
    ingredientsUsedThisStep: 'ఈ దశలో వేయవలసినవి:',
    chefTip: 'చెఫ్ చిట్కా',
    upNextStep: 'తదుపరి దశ ({next}):',
    timeRemaining: 'మిగిలిన సమయం',
    stepTimer: 'దశ టైమర్',
    manualActionNoTimer: 'చేతితో చేసే పని — టైమర్ అవసరం లేదు',
    startTimer: 'టైమర్ మొదలుపెట్టు',
    pauseTimer: 'టైమర్ ఆపు',
    resumeTimer: 'కొనసాగించు',
    restartStep: 'మళ్లీ ప్రారంభించు',
    nextStep: 'తదుపరి దశ',
    previousStep: 'మునుపటి దశ',
    repeatInstruction: 'మళ్లీ చదువు',
    confirmVisualJudgment: 'చూసి సరిచూసుకోండి',
    visualJudgmentPrompt: 'ఉల్లిపాయలు ఎర్రగా వేగాయో లేదో సరిచూసి ముందుకు వెళ్లండి.',
    visualJudgmentConfirmed: 'సరిచూశాను ✓',
    foodSafetyNotice: 'గమనిక: ఆహారం పూర్తిగా ఉడికేలా చూసుకోండి. టైమర్లు మార్గదర్శకాలు మాత్రమే.',
    stepTimerCompleteNotification: 'సమయం పూర్తయింది! తదుపరి దశకు సిద్ధమా?',
    exitCookingTitle: 'వంట ఆపివేయాలా?',
    exitCookingMessage: 'ప్రస్తుత టైమర్ ఆగిపోతుంది. మీరు ఎప్పుడైనా మళ్లీ కొనసాగించవచ్చు.',
    keepCooking: 'వంట కొనసాగించు',
    yesExit: 'అవును, నిష్క్రమించు',
    cookingCompleteTitle: 'అభినందనలు!',
    cookingCompleteMessage: 'మీ వంటకం సిద్ధంగా ఉంది. రుచికరంగా ఆస్వాదించండి!',
    rateThisRecipeBtn: 'రేటింగ్ & సమీక్ష ఇవ్వండి',
    backToHome: 'హోమ్‌కు వెళ్లండి',

    // Saved / Vault Screen
    vaultTitle: 'నా వంటకాల వాల్ట్',
    vaultSubtitle: '{count} వంటకాలు ఆఫ్‌లైన్‌లో భద్రపరచబడ్డాయి',
    offlineAssuranceTitle: '100% ఆఫ్‌లైన్ వంటల వాల్ట్',
    offlineAssuranceDesc: 'అన్ని పదార్థాలు, కొలతలు, దశలు మరియు టైమర్లు మీ పరికరంలో భద్రంగా ఉన్నాయి.',
    searchSavedPlaceholder: 'సేవ్ చేసిన వంటకాలను వెతకండి...',
    vaultEmptyTitle: 'మీ వాల్ట్ ఖాళీగా ఉంది',
    vaultEmptyDesc: 'మీకు నచ్చిన వంటకాలను సేవ్ చేసుకోండి, ఇంటర్నెట్ లేకపోయినా ఎప్పుడైనా వండుకోవచ్చు.',
    removeSavedConfirm: 'ఈ వంటకాన్ని వాల్ట్ నుండి తొలగించాలా?',
    removedFromVault: 'వంటకం వాల్ట్ నుండి తొలగించబడింది.',

    // Reviews & Ratings
    ratingsAndReviewsTitle: 'రేటింగ్‌లు & సమీక్షలు',
    averageRatingLabel: 'సగటు రేటింగ్',
    basedOnReviews: '{count} సమీక్షల ఆధారంగా',
    writeReviewTitle: 'రేటింగ్ ఇవ్వండి',
    yourRating: 'మీ రేటింగ్:',
    yourReviewPlaceholder: 'వంటకం రుచి ఎలా ఉందో తెలియజేయండి...',
    submitReviewBtn: 'సమీక్ష సమర్పించండి',
    submittingReview: 'పంపుతున్నాము...',
    anonymousUserNotice: 'సమీక్షలు పరికరం నుండి అనామకంగా పంపబడతాయి.',
    noReviewsState: 'ఈ వంటకానికి సమీక్ష ఇచ్చిన మొదటి వ్యక్తి మీరే అవ్వండి!',
    reviewSuccessMessage: 'ధన్యవాదాలు! మీ సమీక్ష నమోదు చేయబడింది.',
    alreadyReviewedError: 'మీరు ఇప్పటికే ఈ వంటకానికి సమీక్ష ఇచ్చారు.',
    ratingRequiredError: 'దయచేసి 1 నుండి 5 నక్షత్రాల రేటింగ్ ఎంచుకోండి.',
    commentLengthError: 'సమీక్ష కనీసం 3 అక్షరాలు ఉండాలి.',
    anonymousHomeCook: 'ఇంటి వంట మనిషి',
    demoReviewTag: 'నమూనా సమీక్ష (సీడ్ డేటా)',
    localUserReviewTag: 'మీ స్థానిక సమీక్ష (ఈ పరికరం)',
    localStorageDisclaimer: 'స్థానిక పరికర నిల్వ: మీరు సమర్పించే సమీక్షలు ఈ పరికరంలో మాత్రమే సేవ్ చేయబడతాయి మరియు మీ స్థానిక రేటింగ్‌లను లెక్కిస్తాయి (ఇవి గ్లోబల్ క్లౌడ్‌లో భాగస్వామ్యం చేయబడవు).',
    browseAllDishes: 'మొత్తం భారతీయ వంటకాల సమాహారం',
    browseAllDishesSubtitle: '100% ఆఫ్‌లైన్ వంట మార్గదర్శకత్వానికి సిద్ధంగా ఉన్న ప్రాంతీయ వంటకాలు',
    showMoreRecipes: 'మరిన్ని వంటకాలు చూడండి',
    viewAllRecipes: 'అన్నీ చూడండి',

    // Common & Errors
    errorTitle: 'సమాచారం',
    networkError: 'సర్వర్‌తో కనెక్ట్ అవ్వడం లేదు. మీ ఇంటర్నెట్ సరిచూసుకోండి.',
    close: 'మూసివేయి',
    done: 'పూర్తయింది'
  },

  hi: {
    // Navigation
    navHome: 'होम',
    navDiscover: 'सामग्री',
    navCook: 'पकाएं',
    navSaved: 'सहेजे गए',
    navVault: 'वॉल्ट',
    navFridge: 'फ्रिज',
    navPlanner: 'मील प्लान',
    navGrocery: 'किराना',

    // Header & Brand
    brandTitle: 'AI मंत्र',
    brandSubtitle: 'रसोई सहायक',
    introSlogan: 'आपकी रसोई, आपकी सामग्री, आपका निजी AI शेफ।',
    online: 'ऑनलाइन',
    offline: 'ऑफ़लाइन मोड',
    offlineBanner: 'ऑफ़लाइन मोड — सहेजी गई रेसिपी, टाइमर और आवाज़ 100% ऑफ़लाइन काम करते हैं।',
    openVault: 'वॉल्ट',
    muteVoice: 'आवाज़ बंद करें',
    unmuteVoice: 'आवाज़ चालू करें',

    // Home Screen
    welcomeTitle: 'नमस्ते! स्वागत है',
    welcomeSubtitle: 'अपनी रसोई में रखी सामग्री से बनाएं लाजवाब और स्वादिष्ट व्यंजन।',
    cookWithMyIngredients: 'मेरी सामग्री से बनाएं',
    cookWithIngredientsDesc: 'अपनी सामग्री टाइप करें या फ्रिज की फोटो खींचें।',
    searchRecipesPlaceholder: 'व्यंजन, सामग्री या विधि खोजें...',
    trendingRecipes: 'ट्रेंडिंग रेसिपीज',
    topRatedByHomeCooks: 'घर के शेफ द्वारा टॉप रेटेड',
    topRatedSubtitle: 'सच्ची रेटिंग और समीक्षाओं के आधार पर लोकप्रिय व्यंजन।',
    popularThisWeek: 'इस हफ्ते के लोकप्रिय',
    quickMeals: 'झटपट भोजन (< 25 मिनट)',
    quickMealsSubtitle: 'मिनटों में तैयार होने वाले स्वादिष्ट व्यंजन।',
    curatedDemoTag: 'क्लासिक रेसिपी',
    communityReviewsTag: 'जांची-परखी',
    noReviewsYet: 'अभी कोई समीक्षा नहीं है। आप सबसे पहले रेटिंग दें!',
    refreshRecommendations: 'सुझाव रिफ्रेश करें',

    // Indian Food Catalogue & Regional Filters
    catalogueTitle: 'भारतीय भोजन संग्रह (100+ प्रामाणिक व्यंजन)',
    catalogueSubtitle: 'आंध्र, तेलंगाना, पंजाब, बंगाल, महाराष्ट्र और अन्य क्षेत्रों के प्रामाणिक व्यंजन',
    pantryMatchedTitle: 'आपकी रसोई सामग्री से बनने वाले व्यंजन',
    pantryMatchedSubtitle: 'रसोई में उपलब्ध सामग्री के अनुसार सुझाई गई रेसिपी',
    matchPercent: '% मैच',
    missingItems: 'ज़रूरी',
    allAvailable: 'सभी सामग्री मौजूद हैं!',
    allRegions: 'अखिल भारत',
    southIndian: 'दक्षिण भारतीय',
    northIndian: 'उत्तर भारतीय',
    westIndian: 'पश्चिम भारतीय',
    eastNeIndian: 'पूर्व और पूर्वोत्तर',
    allCategories: 'सभी व्यंजन',
    categoryRiceBiryani: 'चावल और बिरयानी',
    categoryCurryDal: 'सब्जी और दाल',
    categoryBreakfast: 'नाश्ता और टिफिन',
    categoryBreadRoti: 'रोटी और पराठा',
    categorySnacks: 'स्नैक्स और चाट',
    categorySweets: 'मिठाई व मिष्ठान',
    categorySeafood: 'मछली और समुद्री भोजन',
    dietVeg: 'शाकाहारी',
    dietNonVeg: 'मांसाहारी',
    dietVegan: 'वीगन',
    dietEgg: 'अंडा',
    dietChicken: 'चिकन',
    dietMutton: 'मटन',
    dietFish: 'मछली',
    mealBreakfast: 'नाश्ता',
    mealLunch: 'दोपहर का भोजन',
    mealDinner: 'रात का भोजन',
    mealSnack: 'स्नैक्स',
    filterByRegion: 'क्षेत्र के अनुसार',
    filterByCategory: 'व्यंजन का प्रकार',
    filterByDiet: 'आहार',
    resultsFound: 'व्यंजन मिले',
    clearFilters: 'फ़िल्टर रीसेट करें',

    // Recipe Selection Wizard
    wizardTitle: 'अपनी पसंदीदा परफेक्ट रेसिपी चुनें',
    wizardSubtitle: 'आइए पकाने के लिए कुछ बेहद स्वादिष्ट खोजें।',
    wizardStepIndicator: 'चरण {current} / {total}',
    wizardStep1Heading: 'आपका क्या खाने का मन है?',
    wizardStep1Subtitle: 'आज के लिए अपना भोजन चुनें',
    wizardStep2Heading: 'आपकी भोजन पसंद क्या है?',
    wizardStep2Subtitle: 'शाकाहारी, मांसाहारी या वीगन चुनें',
    wizardStep3Heading: 'आपको किस क्षेत्र का भोजन पसंद है?',
    wizardStep3Subtitle: 'लाइव संख्या के साथ प्रामाणिक क्षेत्रीय व्यंजन देखें',
    wizardStep4Heading: 'आप किस प्रकार का व्यंजन बनाना चाहते हैं?',
    wizardStep4Subtitle: 'अपनी पसंद के अनुसार उपलब्ध श्रेणी चुनें',
    wizardBack: 'पीछे',
    wizardContinue: 'आगे बढ़ें',
    wizardFindRecipes: 'मेरी रेसिपी खोजें',
    wizardReset: 'फ़िल्टर रीसेट करें',
    wizardDishesCountBadge: '{count} व्यंजन',
    wizardNoResultsTitle: 'कोई मेल खाती रेसिपी नहीं मिली',
    wizardNoResultsDesc: 'इस भोजन, आहार पसंद, क्षेत्र और श्रेणी के सटीक संयोजन से कोई रेसिपी उपलब्ध नहीं है। कृपया अपनी पसंद बदलकर पुनः प्रयास करें।',
    wizardChangeFilters: 'पसंद बदलें',
    wizardCategoryNotAvailable: 'इस चयन के लिए उपलब्ध नहीं है',
    wizardDishesFoundSummary: '{count} मेल खाती रेसिपी मिलीं',
    wizardVeganExcludedNote: 'डेयरी, अंडा, मांस, मछली और घी रहित 100% पादप भोजन',
    wizardVegDesc: 'डेयरी युक्त पारंपरिक शाकाहारी व्यंजन (मांस, मछली या अंडा नहीं)',
    wizardNonVegDesc: 'चिकन, मटन, मछली, समुद्री भोजन या अंडे से बने व्यंजन',
    wizardVeganDesc: '100% पादप आधारित (डेयरी, अंडे, मांस, मछली और घी रहित)',
    wizardSelectOptionPrompt: 'कृपया आगे बढ़ने के लिए एक विकल्प चुनें',

    // Discover Screen
    discoverTitle: 'रेसिपी खोजें',
    discoverSubtitle: 'सामग्री दर्ज करें और AI आपके लिए बेहतरीन रेसिपी तैयार करेगा।',
    ingredientInputPlaceholder: 'सामग्री लिखें (जैसे टमाटर, चावल, प्याज, आलू)...',
    addIngredientBtn: 'जोड़ें',
    yourIngredients: 'आपकी सामग्री',
    clearAll: 'सब हटाएं',
    quickAdditions: 'जल्दी से जोड़ने योग्य',
    scanFridgePantry: 'फोटो स्कैन करें',
    voiceDictation: 'बोलकर बताएं',
    listeningVoice: 'सुन रहे हैं...',
    listeningPrompt: 'बोलिए — आपकी सामग्री सूची में जोड़ी जा रही है...',
    dietaryPreferencesTitle: 'आहार प्राथमिकता',
    allDiet: 'सभी',
    vegDiet: 'शाकाहारी',
    nonVegDiet: 'मांसाहारी',
    healthyDiet: 'पौष्टिक / कम तेल',
    servingsTitle: 'कितने लोगों के लिए (सर्विंग्स)',
    allergiesTitle: 'एलर्जी या परहेज (वैकल्पिक)',
    allergiesPlaceholder: 'जैसे मूंगफली, ग्लूटेन, दूध (वैकल्पिक)...',
    equipmentTitle: 'उपलब्ध बर्तन व उपकरण',
    findRecipesBtn: 'रेसिपी खोजें',
    findRecipesBtnCount: 'रेसिपी खोजें ({count})',
    creatingRecipesLoading: 'शेफ नई रेसिपी तैयार कर रहे हैं...',
    samplePantryBtn: '✨ आम घरेलू सामग्री के साथ देखें',
    recipeSuggestionsTitle: 'आपके लिए चुनिंदा रेसिपीज',
    availableIngredientsCount: '{count} उपलब्ध',
    missingIngredientsCount: '{count} आवश्यक',
    offlineAiNotice: 'नई AI रेसिपी के लिए इंटरनेट चाहिए। ऑफ़लाइन होने पर वॉल्ट से रेसिपी पकाएं!',
    emptyIngredientsWarning: 'कृपया कम से कम एक सामग्री दर्ज करें।',

    // Recipe Card & Details
    prepTime: 'तैयारी',
    cookTime: 'पकाना',
    totalTime: 'कुल समय',
    servings: 'सर्विंग्स',
    difficulty: 'स्तर',
    easy: 'आसान',
    medium: 'मध्यम',
    hard: 'कठिन',
    viewRecipe: 'रेसिपी देखें',
    startCooking: 'पकाना शुरू करें',
    cookNow: 'अभी बनाएं',
    saveRecipe: 'सहेजें',
    savedOffline: 'सहेजा गया',
    availableOffline: 'ऑफ़लाइन उपलब्ध',
    equipmentNeeded: 'आवश्यक बर्तन',
    ingredientsList: 'सामग्री और मात्रा',
    cookingSteps: 'बनाने की विधि',
    safetyNotes: 'रसोई सुरक्षा निर्देश',
    servingAdjustment: 'सर्विंग्स बदलें',
    scaleServingsHelp: 'लोगों की संख्या बदलने पर सामग्री की मात्रा अपने आप बदल जाती है।',
    cookingVideoTitle: 'कुकिंग वीडियो',
    cookingVideoUnavailable: 'कुकिंग वीडियो जल्द आ रहा है।',
    watchCookingVideo: 'कुकिंग वीडियो देखें',
    cookingVideoAvailable: 'कुकिंग वीडियो उपलब्ध है',
    cookingVisualTitle: '3D कुकिंग विज़ुअल गाइड',
    subStepLabel: 'उप-कदम',
    playVisual: 'विज़ुअल चलाएं',
    pauseVisual: 'रोकें',
    replayVisual: 'फिर से दिखाएं',
    nextSubStep: 'अगली क्रिया',
    prevSubStep: 'पिछली क्रिया',
    switch3D: '3D एनीमेशन',
    switchVideo: 'वीडियो गाइड',
    fullscreen: 'फुल स्क्रीन',
    exitFullscreen: 'स्क्रीन से बाहर',
    procedural3DNotice: 'रियल-टाइम 3D कुकिंग एनीमेशन (प्रोसीजरल)',
    webglFallbackNotice: 'इस डिवाइस पर 3D समर्थित नहीं है। चित्र दिखाया जा रहा है।',

    // Cook Mode Screen
    cookingModeTitle: 'गाइडेड कुकिंग मोड',
    chooseRecipeToCook: 'पकाने के लिए रेसिपी चुनें',
    noActiveRecipePrompt: 'वॉल्ट से या सामग्री खोजकर कोई रेसिपी चुनें।',
    pickFromSaved: 'वॉल्ट खोलें',
    pickFromDiscover: 'नई रेसिपी खोजें',
    stepCounter: 'कदम {current} / कुल {total}',
    currentStepInstruction: 'वर्तमान निर्देश',
    ingredientsUsedThisStep: 'इस चरण की सामग्री:',
    chefTip: 'शेफ की टिप',
    upNextStep: 'अगला चरण ({next}):',
    timeRemaining: 'बचा हुआ समय',
    stepTimer: 'टाइमर',
    manualActionNoTimer: 'मैन्युअल काम — टाइमर की जरूरत नहीं',
    startTimer: 'टाइमर शुरू करें',
    pauseTimer: 'टाइमर रोकें',
    resumeTimer: 'जारी रखें',
    restartStep: 'फिर से शुरू करें',
    nextStep: 'अगला चरण',
    previousStep: 'पिछला चरण',
    repeatInstruction: 'दोहराएं',
    confirmVisualJudgment: 'देखकर पुष्टि करें',
    visualJudgmentPrompt: 'कृपया देखें कि क्या सामग्री सुनहरी/तैयार हो गई है, फिर आगे बढ़ें।',
    visualJudgmentConfirmed: 'पुष्टि की गई ✓',
    foodSafetyNotice: 'ध्यान दें: भोजन पूरी तरह पकना सुनिश्चित करें। टाइमर केवल मार्गदर्शन हैं।',
    stepTimerCompleteNotification: 'समय पूरा हुआ! क्या अगले निर्देश के लिए तैयार हैं?',
    exitCookingTitle: 'कुकिंग से बाहर निकलें?',
    exitCookingMessage: 'वर्तमान टाइमर रुक जाएगा। आप कभी भी फिर से शुरू कर सकते हैं।',
    keepCooking: 'पकाना जारी रखें',
    yesExit: 'हाँ, बाहर निकलें',
    cookingCompleteTitle: 'बधाई हो!',
    cookingCompleteMessage: 'आपका व्यंजन तैयार है। गरमा-गरम परोसें और आनंद लें!',
    rateThisRecipeBtn: 'रेटिंग और समीक्षा दें',
    backToHome: 'होम पर जाएं',

    // Saved / Vault Screen
    vaultTitle: 'मेरी रेसिपी वॉल्ट',
    vaultSubtitle: '{count} रेसिपीज ऑफ़लाइन सहेजी गई हैं',
    offlineAssuranceTitle: '100% ऑफ़लाइन रेसिपी वॉल्ट',
    offlineAssuranceDesc: 'सभी सामग्री, मात्रा, चरण और सटीक टाइमर आपके डिवाइस में सुरक्षित हैं।',
    searchSavedPlaceholder: 'सहेजी गई रेसिपी या सामग्री खोजें...',
    vaultEmptyTitle: 'आपकी वॉल्ट खाली है',
    vaultEmptyDesc: 'होम या खोज से अपनी पसंदीदा रेसिपी सहेजें, ताकि बिना इंटरनेट कभी भी पका सकें।',
    removeSavedConfirm: 'क्या आप इस रेसिपी को वॉल्ट से हटाना चाहते हैं?',
    removedFromVault: 'रेसिपी वॉल्ट से हटा दी गई।',

    // Reviews & Ratings
    ratingsAndReviewsTitle: 'रेटिंग और समीक्षाएं',
    averageRatingLabel: 'औसत रेटिंग',
    basedOnReviews: '{count} समीक्षाओं पर आधारित',
    writeReviewTitle: 'रेटिंग दें',
    yourRating: 'आपकी रेटिंग:',
    yourReviewPlaceholder: 'रेसिपी कैसी बनी, अपना अनुभव साझा करें...',
    submitReviewBtn: 'समीक्षा भेजें',
    submittingReview: 'भेज रहे हैं...',
    anonymousUserNotice: 'समीक्षाएं समुदाय की मदद के लिए बिना नाम के दर्ज की जाती हैं।',
    noReviewsState: 'इस रेसिपी की पहली समीक्षा आप लिखें!',
    reviewSuccessMessage: 'धन्यवाद! आपकी रेटिंग और समीक्षा दर्ज कर ली गई है।',
    alreadyReviewedError: 'आप पहले ही इस रेसिपी की समीक्षा कर चुके हैं।',
    ratingRequiredError: 'कृपया 1 से 5 स्टार रेटिंग चुनें।',
    commentLengthError: 'समीक्षा कम से कम 3 अक्षरों की होनी चाहिए।',
    anonymousHomeCook: 'घर के शेफ',
    demoReviewTag: 'नमूना समीक्षा (सीड डेटा)',
    localUserReviewTag: 'आपकी स्थानीय समीक्षा (इस डिवाइस पर)',
    localStorageDisclaimer: 'स्थानीय डिवाइस स्टोरेज: आपकी समीक्षाएं इस डिवाइस पर सुरक्षित रूप से सहेजी जाती हैं और आपकी स्थानीय रैंकिंग की गणना करती हैं (यह सार्वजनिक वैश्विक क्लाउड पर साझा नहीं होती हैं)।',
    browseAllDishes: 'संपूर्ण भारतीय व्यंजन संग्रह देखें',
    browseAllDishesSubtitle: '100% ऑफ़लाइन कुकिंग गाइड के साथ प्रामाणिक क्षेत्रीय व्यंजन',
    showMoreRecipes: 'और रेसिपी देखें',
    viewAllRecipes: 'सभी देखें',

    // Common & Errors
    errorTitle: 'सूचना',
    networkError: 'सर्वर से संपर्क नहीं हो पा रहा है। अपना इंटरनेट जांचें।',
    close: 'बंद करें',
    done: 'हो गया'
  }
};
