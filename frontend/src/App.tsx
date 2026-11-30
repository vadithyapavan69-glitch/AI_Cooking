import React, { useState, useEffect, useMemo } from 'react';
import {
  WifiOff,
  AlertCircle,
  CheckCircle2,
  Info
} from 'lucide-react';

import {
  Recipe,
  SupportedLanguage,
  DietaryPreference,
  AppNotification,
  RecipeRatingSummary
} from './types/recipe.js';

import { checkBackendHealth, fetchGeneratedRecipes } from './services/api.js';
import {
  saveRecipe,
  getSavedRecipes,
  removeSavedRecipe
} from './services/offlineStorage.js';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis.js';
import { useSpeechRecognition } from './hooks/useSpeechRecognition.js';
import { useNetworkStatus } from './hooks/useNetworkStatus.js';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext.js';
import { getLocalizedRecipeName, localizeRecipe } from './services/centralTranslationService.js';

// Screen Components
import { Header } from './components/Header.js';
import { HomeScreen } from './components/HomeScreen.js';
import { DiscoverScreen } from './components/DiscoverScreen.js';
import { CookScreen } from './components/CookScreen.js';
import { SavedRecipesScreen } from './components/SavedRecipesScreen.js';
import { SmartFridgeScreen } from './components/SmartFridgeScreen.js';
import { WeeklyMealPlannerScreen } from './components/WeeklyMealPlannerScreen.js';
import { GroceryAssistantScreen } from './components/GroceryAssistantScreen.js';
import { BottomNav, MainTabType } from './components/BottomNav.js';
import { getFridgeInventory, getExpiryStatus } from './services/fridgeStorage.js';
import { getSavedGroceryList, populateGroceryFromMealPlan } from './services/groceryStorage.js';
import { WeeklyMealPlan } from './types/recipe.js';

// Modals
import { RecipeDetailsModal } from './components/RecipeDetailsModal.js';
import { CameraScannerModal } from './components/CameraScannerModal.js';
import { CookingCompletionModal } from './components/CookingCompletionModal.js';

function AppContent() {
  const { language, t } = useLanguage();
  const { isOnline } = useNetworkStatus();

  // Navigation State: 'home' | 'discover' | 'cook' | 'saved'
  const [activeTab, setActiveTab] = useState<MainTabType>('home');

  // User Ingredients State
  const [ingredients, setIngredients] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('aimantra_ingredients');
      return saved ? JSON.parse(saved) : ['Tomatoes', 'Onions', 'Potatoes', 'Rice'];
    } catch {
      return ['Tomatoes', 'Onions', 'Potatoes', 'Rice'];
    }
  });

  // Recipes State
  const [discoveredRecipes, setDiscoveredRecipes] = useState<Recipe[]>([]);
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([]);
  const [savedRecipeIds, setSavedRecipeIds] = useState<Set<string>>(new Set());
  const [communityRefreshTrigger, setCommunityRefreshTrigger] = useState<number>(0);

  // Active cooking & modal states
  const [activeCookingRecipe, setActiveCookingRecipe] = useState<Recipe | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [completedRecipe, setCompletedRecipe] = useState<Recipe | null>(null);
  const [isScannerOpen, setIsScannerOpen] = useState<boolean>(false);

  // Backend / AI status
  const [isDemoMode, setIsDemoMode] = useState<boolean>(false);
  const [isGeminiLive, setIsGeminiLive] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Notifications Toast
  const [notification, setNotification] = useState<AppNotification | null>(null);

  // Voice command state
  const [lastVoiceCommand, setLastVoiceCommand] = useState<
    'repeat' | 'pause' | 'resume' | 'next' | 'prev' | 'stop' | null
  >(null);

  // Speech Synthesis Hook
  const {
    isSpeaking,
    isPaused,
    playbackState,
    isMuted,
    rate: speechRate,
    volume: speechVolume,
    speak,
    stop: stopSpeech,
    pause: pauseSpeech,
    resume: resumeSpeech,
    replay: replaySpeech,
    toggleMute,
    setRate: setSpeechRate,
    setVolume: setSpeechVolume,
    isLanguageVoiceAvailable,
    hasNativeVoice,
    isFallbackVoiceActive,
    allowFallbackVoice,
    setAllowFallbackVoice,
    deviceVoiceLimitationNotice,
    selectedVoice
  } = useSpeechSynthesis(language);

  const showNotification = (type: AppNotification['type'], message: string) => {
    const id = Date.now().toString();
    setNotification({ id, type, message });
    setTimeout(() => {
      setNotification((curr) => (curr?.id === id ? null : curr));
    }, 4000);
  };

  // Speech Recognition Hook
  const {
    isListening,
    transcript: speechTranscript,
    startListening,
    stopListening
  } = useSpeechRecognition({
    language,
    onCommand: (cmd) => {
      setLastVoiceCommand(cmd);
    },
    onIngredientDictated: (dictated) => {
      const parts = dictated.split(',').map((p) => p.trim()).filter(Boolean);
      parts.forEach((p) => handleAddIngredient(p));
      showNotification('success', `${t('voiceDictation')}: ${dictated}`);
    }
  });

  // Persist ingredients in local storage
  useEffect(() => {
    try {
      localStorage.setItem('aimantra_ingredients', JSON.stringify(ingredients));
    } catch (_) {}
  }, [ingredients]);

  // Load saved recipes from IndexedDB on startup
  useEffect(() => {
    getSavedRecipes()
      .then((items) => {
        setSavedRecipes(items);
        setSavedRecipeIds(new Set(items.map((i) => i.id)));
      })
      .catch((err) => {
        console.warn('Failed to load saved recipes from IndexedDB:', err);
      });
  }, []);

  // Check Backend Health on Mount
  useEffect(() => {
    checkBackendHealth()
      .then((health) => {
        setIsGeminiLive(health.geminiConfigured && health.mode === 'live');
        setIsDemoMode(!health.geminiConfigured || health.mode === 'demo');
      })
      .catch(() => {
        setIsGeminiLive(false);
        setIsDemoMode(true);
      });
  }, []);

  // Compute live badge counts for Smart Fridge and Grocery
  const fridgeExpiringCount = useMemo(() => {
    try {
      const items = getFridgeInventory();
      return items.filter((i) => getExpiryStatus(i.expiryDate).status === 'expiring_soon').length;
    } catch {
      return 0;
    }
  }, [activeTab]);

  const groceryPendingCount = useMemo(() => {
    try {
      const items = getSavedGroceryList();
      return items.filter((i) => !i.isPurchased).length;
    } catch {
      return 0;
    }
  }, [activeTab]);

  // Connect Smart Fridge to Recipe Generation
  const handleCookWithFridgeIngredients = (fridgeIngredients: string[]) => {
    setIngredients(fridgeIngredients);
    setActiveTab('discover');
    handleFindRecipes({
      ingredients: fridgeIngredients,
      dietaryPreference: 'all',
      servings: 2
    });
    showNotification('success', `Loaded ${fridgeIngredients.length} ingredients from your Smart Fridge!`);
  };

  // Connect Meal Planner to Grocery Assistant
  const handleAddPlanToGrocery = (plan: WeeklyMealPlan) => {
    const fridge = getFridgeInventory();
    const result = populateGroceryFromMealPlan(plan, fridge);
    setActiveTab('grocery');
    showNotification(
      'success',
      `Added ${result.addedCount} items to grocery list (${result.skippedFridgeCount} items already in your fridge were skipped)!`
    );
  };

  // Add / Remove Ingredient Handlers
  const handleAddIngredient = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (ingredients.some((item) => item.toLowerCase() === trimmed.toLowerCase())) {
      showNotification('info', `"${trimmed}" is already in your pantry list.`);
      return;
    }
    setIngredients((prev) => [...prev, trimmed]);
  };

  const handleRemoveIngredient = (index: number) => {
    setIngredients((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearAllIngredients = () => {
    setIngredients([]);
    showNotification('info', t('clearAll'));
  };

  const handleTryExampleIngredients = (exampleList: string[]) => {
    setIngredients(exampleList);
    showNotification('success', 'Loaded kitchen staple ingredients!');
  };

  // Find Recipes via Backend (Gemini or Multilingual Demo)
  const handleFindRecipes = async (params: {
    ingredients: string[];
    dietaryPreference: DietaryPreference;
    servings: number;
    allergies?: string;
    equipment?: string[];
  }) => {
    if (params.ingredients.length === 0) {
      showNotification('warning', t('emptyIngredientsWarning'));
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetchGeneratedRecipes({
        ingredients: params.ingredients,
        language,
        dietaryPreference: params.dietaryPreference,
        servings: params.servings,
        allergies: params.allergies,
        equipment: params.equipment
      });

      if (response.success && response.recipes.length > 0) {
        setDiscoveredRecipes(response.recipes);
        setIsDemoMode(response.isDemo);

        if (response.source === 'demo' || response.isDemo) {
          showNotification('info', response.message || 'Loaded authentic dishes from local Indian recipe catalogue.');
        } else {
          showNotification('success', `Gemini crafted ${response.recipes.length} fresh recipes! ✨`);
        }
      } else {
        showNotification('error', response.message || 'No recipes generated. Please try again.');
      }
    } catch (err: any) {
      showNotification('error', err?.message || 'Failed to connect to backend server.');
    } finally {
      setIsLoading(false);
    }
  };

  // Bookmark / Save Recipe Toggle
  const handleToggleSaveRecipe = async (recipe: Recipe, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      const alreadySaved = savedRecipeIds.has(recipe.id);
      if (alreadySaved) {
        await removeSavedRecipe(recipe.id);
        const updated = savedRecipes.filter((r) => r.id !== recipe.id);
        setSavedRecipes(updated);
        setSavedRecipeIds(new Set(updated.map((r) => r.id)));
        showNotification('info', `Removed "${recipe.name}" from Vault`);
      } else {
        const localizedToSave = localizeRecipe(recipe, language);
        await saveRecipe(localizedToSave);
        const updated = [localizedToSave, ...savedRecipes.filter((r) => r.id !== recipe.id)];
        setSavedRecipes(updated);
        setSavedRecipeIds(new Set(updated.map((r) => r.id)));
        showNotification('success', `Saved "${getLocalizedRecipeName(recipe, language)}" for offline cooking! 🔖`);
      }
    } catch (err: any) {
      showNotification('error', `Failed to update saved recipe: ${err?.message}`);
    }
  };

  const handleRemoveSavedRecipe = async (id: string) => {
    try {
      await removeSavedRecipe(id);
      const updated = savedRecipes.filter((r) => r.id !== id);
      setSavedRecipes(updated);
      setSavedRecipeIds(new Set(updated.map((r) => r.id)));
      showNotification('info', 'Recipe removed from Vault');
    } catch (err: any) {
      showNotification('error', 'Failed to remove recipe');
    }
  };

  // Start Guided Cooking
  const handleStartCooking = (recipe: Recipe) => {
    setSelectedRecipe(null);
    setActiveCookingRecipe(recipe);
    setActiveTab('cook');

    // Announce start in user's selected language using native dish name
    const spokenRecipeName = getLocalizedRecipeName(recipe, language);

    const langGreetings: Record<SupportedLanguage, string> = {
      en: `Starting cooking for ${spokenRecipeName}. Let's make something delicious!`,
      te: `${spokenRecipeName} వంట ప్రారంభించాము. రండి, చేద్దాం!`,
      hi: `${spokenRecipeName} बनाना शुरू करते हैं। चलिए स्वादिष्ट बनाते हैं!`
    };

    if (!isMuted) {
      speak(langGreetings[language] || langGreetings.en, language);
    }
  };

  // Complete Cooking Flow
  const handleFinishCooking = (recipe: Recipe) => {
    setActiveCookingRecipe(null);
    setCompletedRecipe(recipe);

    // Save completed recipe to IndexedDB automatically
    saveRecipe(recipe).then(() => {
      getSavedRecipes().then((items) => {
        setSavedRecipes(items);
        setSavedRecipeIds(new Set(items.map((i) => i.id)));
      });
    });
  };

  // Synchronize reviews/ratings across screens
  const handleRecipeRatingUpdated = (recipeId: string, summary: RecipeRatingSummary) => {
    setDiscoveredRecipes((prev) =>
      prev.map((r) => (r.id === recipeId ? { ...r, ratingSummary: summary } : r))
    );
    setSavedRecipes((prev) =>
      prev.map((r) => (r.id === recipeId ? { ...r, ratingSummary: summary } : r))
    );
    setCommunityRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-ambient flex flex-col font-sans text-ink selection:bg-forest/20">
      {/* Offline Alert Banner */}
      {!isOnline && (
        <div className="bg-amber-600 text-white text-[11px] font-bold px-4 py-1.5 flex items-center justify-between shadow-xs z-50 animate-fadeIn">
          <span className="flex items-center gap-1.5 truncate">
            <WifiOff className="w-3.5 h-3.5 shrink-0" />
            <span>{t('offlineBanner')}</span>
          </span>
          <button
            onClick={() => setActiveTab('saved')}
            className="underline text-[10px] font-extrabold uppercase shrink-0 ml-2 hover:text-amber-100"
          >
            {t('navSaved')}
          </button>
        </div>
      )}

      {/* App Header (Sticky Top Bar) */}
      <Header
        isMuted={isMuted}
        onToggleMute={toggleMute}
        isGeminiLive={isGeminiLive}
        isOnline={isOnline}
      />

      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-14 left-4 right-4 z-50 max-w-md mx-auto pointer-events-none animate-bounce">
          <div
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl shadow-xl text-xs font-bold border pointer-events-auto ${
              notification.type === 'error'
                ? 'bg-rose-50 text-rose-800 border-rose-300'
                : notification.type === 'warning'
                ? 'bg-amber-50 text-amber-800 border-amber-300'
                : notification.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-forest text-white border-forest-light'
            }`}
          >
            {notification.type === 'error' || notification.type === 'warning' ? (
              <AlertCircle className="w-4 h-4 shrink-0" />
            ) : notification.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <Info className="w-4 h-4 shrink-0" />
            )}
            <span className="truncate flex-1">{notification.message}</span>
          </div>
        </div>
      )}

      {/* Main Viewport Container: Full Width on Mobile, Max-W-5xl Responsive on Desktop */}
      <main className="w-full flex-1 max-w-5xl mx-auto px-3 sm:px-6 py-4 pb-28">
        {/* SCREEN 1: HOME */}
        {activeTab === 'home' && (
          <HomeScreen
            onOpenDiscover={() => setActiveTab('discover')}
            onSelectRecipe={(rec) => setSelectedRecipe(rec)}
            onStartCooking={(rec) => handleStartCooking(rec)}
            savedRecipeIds={savedRecipeIds}
            onToggleSave={handleToggleSaveRecipe}
            refreshTrigger={communityRefreshTrigger}
            ingredients={ingredients}
            onNavigateToTab={(tab) => setActiveTab(tab)}
          />
        )}

        {/* FEATURE 1: SMART FRIDGE AI */}
        {activeTab === 'fridge' && (
          <SmartFridgeScreen
            onCookWithIngredients={handleCookWithFridgeIngredients}
            isOnline={isOnline}
            onNotification={showNotification}
          />
        )}

        {/* FEATURE 3: WEEKLY AI MEAL PLANNER */}
        {activeTab === 'planner' && (
          <WeeklyMealPlannerScreen
            onOpenRecipeDetails={(rec) => setSelectedRecipe(rec)}
            onStartCooking={(rec) => handleStartCooking(rec)}
            onAddPlanToGrocery={handleAddPlanToGrocery}
            onNotification={showNotification}
            isOnline={isOnline}
          />
        )}

        {/* FEATURE 4: SMART GROCERY ASSISTANT */}
        {activeTab === 'grocery' && (
          <GroceryAssistantScreen
            onNotification={showNotification}
            onNavigateToFridge={() => setActiveTab('fridge')}
            onNavigateToMealPlan={() => setActiveTab('planner')}
          />
        )}

        {/* SCREEN: RECIPE DISCOVERY & INGREDIENT PANTRY */}
        {activeTab === 'discover' && (
          <DiscoverScreen
            ingredients={ingredients}
            onAddIngredient={handleAddIngredient}
            onRemoveIngredient={handleRemoveIngredient}
            onClearAllIngredients={handleClearAllIngredients}
            onTryExampleIngredients={handleTryExampleIngredients}
            onOpenScanner={() => setIsScannerOpen(true)}
            onFindRecipes={handleFindRecipes}
            isLoading={isLoading}
            recipes={discoveredRecipes}
            onSelectRecipe={(rec) => setSelectedRecipe(rec)}
            onStartCooking={(rec) => handleStartCooking(rec)}
            savedRecipeIds={savedRecipeIds}
            onToggleSave={handleToggleSaveRecipe}
            isListening={isListening}
            onToggleSpeechRecognition={() => {
              if (isListening) stopListening();
              else startListening();
            }}
            speechTranscript={speechTranscript}
            isOnline={isOnline}
            onGoToVault={() => setActiveTab('saved')}
          />
        )}

        {/* SCREEN: GUIDED COOKING */}
        {activeTab === 'cook' && (
          <CookScreen
            recipe={activeCookingRecipe}
            onExitCooking={() => setActiveCookingRecipe(null)}
            onFinishCooking={handleFinishCooking}
            onSelectRecipeToCook={handleStartCooking}
            savedRecipes={savedRecipes}
            onOpenDiscover={() => setActiveTab('discover')}
            onOpenSavedVault={() => setActiveTab('saved')}
            isSaved={activeCookingRecipe ? savedRecipeIds.has(activeCookingRecipe.id) : false}
            onToggleSave={handleToggleSaveRecipe}
            onOpenRateModal={(rec) => setSelectedRecipe(rec)}
            speak={speak}
            stopSpeech={stopSpeech}
            pauseSpeech={pauseSpeech}
            resumeSpeech={resumeSpeech}
            replaySpeech={replaySpeech}
            isSpeaking={isSpeaking}
            isPaused={isPaused}
            playbackState={playbackState}
            isMuted={isMuted}
            onToggleMute={toggleMute}
            speechRate={speechRate}
            onSetSpeechRate={setSpeechRate}
            speechVolume={speechVolume}
            onSetSpeechVolume={setSpeechVolume}
            hasNativeVoice={hasNativeVoice}
            isFallbackVoiceActive={isFallbackVoiceActive}
            allowFallbackVoice={allowFallbackVoice}
            onToggleFallbackVoice={setAllowFallbackVoice}
            isListening={isListening}
            onToggleSpeechRecognition={() => {
              if (isListening) stopListening();
              else startListening();
            }}
            lastVoiceCommand={lastVoiceCommand}
            clearVoiceCommand={() => setLastVoiceCommand(null)}
            isVoiceAvailable={isLanguageVoiceAvailable}
            deviceVoiceLimitationNotice={deviceVoiceLimitationNotice}
            selectedVoice={selectedVoice}
          />
        )}

        {/* SCREEN: SAVED RECIPES (VAULT) */}
        {activeTab === 'saved' && (
          <SavedRecipesScreen
            savedRecipes={savedRecipes}
            onSelectRecipe={(rec) => setSelectedRecipe(rec)}
            onStartCooking={(rec) => handleStartCooking(rec)}
            onRemoveSavedRecipe={handleRemoveSavedRecipe}
            isOnline={isOnline}
            onGoToDiscover={() => setActiveTab('discover')}
          />
        )}
      </main>

      {/* Floating Bottom Navigation Bar */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={(tab) => {
          if (tab !== 'cook') stopSpeech();
          setActiveTab(tab);
        }}
        savedCount={savedRecipes.length}
        hasActiveCookingRecipe={Boolean(activeCookingRecipe)}
        fridgeExpiringCount={fridgeExpiringCount}
        groceryPendingCount={groceryPendingCount}
      />

      {/* Modals */}
      <RecipeDetailsModal
        recipe={selectedRecipe}
        isOpen={Boolean(selectedRecipe)}
        onClose={() => setSelectedRecipe(null)}
        onStartGuidedCooking={(scaledRecipe) => handleStartCooking(scaledRecipe)}
        isSaved={selectedRecipe ? savedRecipeIds.has(selectedRecipe.id) : false}
        onToggleSave={handleToggleSaveRecipe}
        onRecipeRatingUpdated={handleRecipeRatingUpdated}
      />

      <CameraScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onIngredientsConfirmed={(newItems) => {
          newItems.forEach((item) => handleAddIngredient(item));
          showNotification('success', `Added ${newItems.length} ingredients from photo!`);
        }}
        language={language}
      />

      <CookingCompletionModal
        recipe={completedRecipe}
        isOpen={Boolean(completedRecipe)}
        onClose={() => setCompletedRecipe(null)}
        language={language}
        speak={speak}
      />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
