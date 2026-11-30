import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  Plus,
  X,
  Camera,
  Mic,
  MicOff,
  ChefHat,
  RotateCcw,
  AlertCircle,
  CheckCircle2,
  Flame,
  Utensils,
  Layers,
  ShieldAlert,
  WifiOff,
  BookOpen
} from 'lucide-react';
import { Recipe, SupportedLanguage, DietaryPreference, MealType } from '../types/recipe.js';
import { useLanguage } from '../i18n/LanguageContext.js';
import { RecipeCard } from './RecipeCard.js';
import { recommendByPantry, INDIAN_CATALOGUE_RECIPES } from '../data/indianCatalogue.js';
import { translateIngredientName } from '../services/centralTranslationService.js';

interface DiscoverScreenProps {
  ingredients: string[];
  onAddIngredient: (name: string) => void;
  onRemoveIngredient: (index: number) => void;
  onClearAllIngredients: () => void;
  onTryExampleIngredients: (items: string[]) => void;
  onOpenScanner: () => void;
  onFindRecipes: (params: {
    ingredients: string[];
    dietaryPreference: DietaryPreference;
    servings: number;
    allergies?: string;
    equipment?: string[];
  }) => Promise<void>;
  isLoading: boolean;
  recipes: Recipe[];
  onSelectRecipe: (recipe: Recipe) => void;
  onStartCooking: (recipe: Recipe) => void;
  savedRecipeIds: Set<string>;
  onToggleSave: (recipe: Recipe, e?: React.MouseEvent) => void;
  isListening: boolean;
  onToggleSpeechRecognition: () => void;
  speechTranscript: string;
  isOnline: boolean;
  onGoToVault: () => void;
}

export const DiscoverScreen: React.FC<DiscoverScreenProps> = ({
  ingredients,
  onAddIngredient,
  onRemoveIngredient,
  onClearAllIngredients,
  onTryExampleIngredients,
  onOpenScanner,
  onFindRecipes,
  isLoading,
  recipes,
  onSelectRecipe,
  onStartCooking,
  savedRecipeIds,
  onToggleSave,
  isListening,
  onToggleSpeechRecognition,
  speechTranscript,
  isOnline,
  onGoToVault
}) => {
  const { language, t } = useLanguage();
  const [inputText, setInputText] = useState<string>('');
  const [dietary, setDietary] = useState<DietaryPreference>('all');
  const [servings, setServings] = useState<number>(2);
  const [allergiesText, setAllergiesText] = useState<string>('');
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([
    'Stove / Pan',
    'Chef Knife'
  ]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Instant matches from built-in 106 Indian Recipe Catalogue
  const pantryCatalogueMatches = useMemo(() => {
    if (ingredients.length === 0) return [];
    return recommendByPantry(ingredients, {
      dietaryPreference: dietary !== 'all' ? dietary : undefined,
      limit: 4
    });
  }, [ingredients, dietary]);

  const quickIngredients = [
    { name: 'Tomatoes', emoji: '🍅' },
    { name: 'Onions', emoji: '🧅' },
    { name: 'Rice', emoji: '🍚' },
    { name: 'Potatoes', emoji: '🥔' },
    { name: 'Eggs', emoji: '🥚' },
    { name: 'Garlic', emoji: '🧄' },
    { name: 'Paneer', emoji: '🧀' },
    { name: 'Chicken', emoji: '🍗' },
    { name: 'Coriander', emoji: '🌿' },
    { name: 'Green Chilies', emoji: '🌶️' }
  ];

  const equipmentOptions = [
    'Stove / Pan',
    'Pressure Cooker',
    'Oven',
    'Microwave',
    'Blender / Mixer',
    'Air Fryer'
  ];

  const handleAdd = (val?: string) => {
    const raw = (val !== undefined ? val : inputText).trim();
    if (!raw) return;

    setErrorMessage(null);
    const items = raw.split(',').map((s) => s.trim()).filter(Boolean);
    items.forEach((item) => onAddIngredient(item));

    if (val === undefined) {
      setInputText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  const toggleEquipment = (eq: string) => {
    setSelectedEquipment((prev) =>
      prev.includes(eq) ? prev.filter((item) => item !== eq) : [...prev, eq]
    );
  };

  const handleSearchTrigger = () => {
    if (ingredients.length === 0) {
      setErrorMessage(t('emptyIngredientsWarning'));
      return;
    }
    setErrorMessage(null);

    onFindRecipes({
      ingredients,
      dietaryPreference: dietary,
      servings,
      allergies: allergiesText.trim() || undefined,
      equipment: selectedEquipment
    });
  };

  return (
    <div className="space-y-5 pb-20 animate-fadeIn">
      {/* Title & Introduction */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-forest text-saffron flex items-center justify-center shadow-xs">
            <Sparkles className="w-4 h-4 fill-saffron" />
          </div>
          <h1 className="text-lg sm:text-xl font-extrabold text-ink tracking-tight">
            {t('discoverTitle')}
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-ink-muted">
          {t('discoverSubtitle')}
        </p>
      </div>

      {/* Offline Alert when disconnected */}
      {!isOnline && (
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start justify-between gap-3 shadow-xs">
          <div className="flex items-start gap-2">
            <WifiOff className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block">Offline Notice</span>
              <span>{t('offlineAiNotice')}</span>
            </div>
          </div>
          <button
            onClick={onGoToVault}
            className="px-3 py-1 rounded-full bg-amber-700 text-white font-extrabold text-[11px] shrink-0 active:scale-95 hover:bg-amber-800"
          >
            {t('navVault')}
          </button>
        </div>
      )}

      {/* Main Ingredient Input Panel */}
      <div className="bg-surface rounded-app p-4 sm:p-5 shadow-mobile-card border border-forest/10 space-y-4">
        {/* Input Bar with Mic, Camera, and Add Button */}
        <div className="space-y-1.5">
          <div className="relative flex items-center bg-cream-100 rounded-full border border-forest/15 px-3.5 py-1.5 shadow-inner focus-within:border-forest focus-within:ring-2 focus-within:ring-forest/10 transition-all">
            <input
              id="discover-ingredient-input"
              type="text"
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              onKeyDown={handleKeyDown}
              placeholder={t('ingredientInputPlaceholder')}
              className="w-full bg-transparent border-0 text-xs sm:text-sm text-ink placeholder:text-ink-subtle focus:outline-none"
            />

            {inputText && (
              <button
                onClick={() => setInputText('')}
                className="p-1 text-ink-subtle hover:text-ink mr-1 text-xs"
              >
                ✕
              </button>
            )}

            {/* Embedded Action Controls */}
            <div className="flex items-center gap-1 shrink-0">
              {/* Camera Scanner Button */}
              <button
                id="discover-open-camera-btn"
                onClick={onOpenScanner}
                title={t('scanFridgePantry')}
                aria-label={t('scanFridgePantry')}
                className="p-1.5 sm:p-2 rounded-full text-forest hover:bg-cream-200 active:scale-90 transition-all"
              >
                <Camera className="w-4 h-4 text-forest" />
              </button>

              {/* Speech-to-Text Mic Button */}
              <button
                id="discover-voice-mic-btn"
                onClick={onToggleSpeechRecognition}
                title={isListening ? t('listeningVoice') : t('voiceDictation')}
                aria-label={t('voiceDictation')}
                className={`p-1.5 sm:p-2 rounded-full transition-all active:scale-90 ${
                  isListening
                    ? 'bg-rose-500 text-white animate-pulse'
                    : 'text-forest hover:bg-cream-200'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-forest" />}
              </button>

              {/* Add Button */}
              <button
                id="discover-add-ingredient-btn"
                onClick={() => handleAdd()}
                className="p-1.5 sm:p-2 rounded-full bg-forest text-white hover:bg-forest-light active:scale-90 transition-all shadow-xs"
                title={t('addIngredientBtn')}
                aria-label={t('addIngredientBtn')}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Real-time Voice Recognition Prompt Banner */}
          {isListening && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-rose-50 border border-rose-200 rounded-2xl text-[11px] text-rose-800 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="truncate">
                {speechTranscript ? `"${speechTranscript}"` : t('listeningPrompt')}
              </span>
            </div>
          )}

          {errorMessage && (
            <p className="text-[11px] font-bold text-rose-600 px-2 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errorMessage}</span>
            </p>
          )}
        </div>

        {/* Current Ingredient Chips */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-ink-muted">
            <span>{t('yourIngredients')} ({ingredients.length})</span>
            {ingredients.length > 0 && (
              <button
                onClick={onClearAllIngredients}
                className="text-rose-600 hover:text-rose-700 font-semibold"
              >
                {t('clearAll')}
              </button>
            )}
          </div>

          {ingredients.length === 0 ? (
            <p className="text-xs text-ink-subtle py-3 text-center bg-cream-100/70 rounded-2xl border border-dashed border-forest/10">
              {t('emptyIngredientsWarning')}
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto no-scrollbar py-0.5">
              {ingredients.map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-surface text-forest-dark border border-forest/15 text-xs font-bold shadow-xs transition-transform active:scale-95"
                >
                  <span>{translateIngredientName(item, language)}</span>
                  <button
                    onClick={() => onRemoveIngredient(idx)}
                    className="hover:text-rose-600 active:scale-90"
                    aria-label={`Remove ${item}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Quick-Add Common Ingredients */}
        <div className="space-y-1.5 pt-1">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-ink-subtle block">
            {t('quickAdditions')}
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {quickIngredients.map((item) => {
              const alreadyHas = ingredients.some(
                (i) => i.toLowerCase() === item.name.toLowerCase()
              );
              return (
                <button
                  key={item.name}
                  onClick={() => handleAdd(item.name)}
                  disabled={alreadyHas}
                  className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all active:scale-95 border ${
                    alreadyHas
                      ? 'bg-cream-200/50 text-ink-subtle border-transparent cursor-default'
                      : 'bg-cream-100 text-ink hover:bg-forest hover:text-white border-forest/15 shadow-xs'
                  }`}
                >
                  <span>{item.emoji}</span>
                  <span>{translateIngredientName(item.name, language)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Filters Section: Dietary, Servings, Allergies, Equipment */}
        <div className="pt-2 border-t border-forest/10 space-y-3">
          {/* Dietary Preference & Servings Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Dietary Preference */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-ink-muted">
                {t('dietaryPreferencesTitle')}
              </label>
              <div className="flex items-center gap-1 bg-cream-100 p-0.5 rounded-full border border-forest/10 text-xs">
                {(['all', 'veg', 'non-veg', 'healthy'] as DietaryPreference[]).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setDietary(mode)}
                    className={`flex-1 py-1 rounded-full text-[10px] font-bold capitalize transition-all ${
                      dietary === mode
                        ? 'bg-forest text-white shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {mode === 'all'
                      ? t('allDiet')
                      : mode === 'veg'
                      ? '🌱 ' + t('vegDiet')
                      : mode === 'non-veg'
                      ? '🍗 ' + t('nonVegDiet')
                      : '🥗 ' + t('healthyDiet')}
                  </button>
                ))}
              </div>
            </div>

            {/* Servings Adjustment */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-ink-muted">
                {t('servingsTitle')}: <span className="text-forest font-extrabold">{servings}</span>
              </label>
              <div className="flex items-center gap-1 bg-cream-100 p-0.5 rounded-full border border-forest/10 text-xs">
                {[1, 2, 4, 6].map((num) => (
                  <button
                    key={num}
                    onClick={() => setServings(num)}
                    className={`flex-1 py-1 rounded-full text-[10px] font-bold transition-all ${
                      servings === num
                        ? 'bg-forest text-white shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {num}p
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Optional Allergies / Exclusions */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-ink-muted">
              {t('allergiesTitle')}
            </label>
            <input
              type="text"
              value={allergiesText}
              onChange={(e) => setAllergiesText(e.target.value)}
              placeholder={t('allergiesPlaceholder')}
              className="w-full bg-cream-100 rounded-full border border-forest/15 px-3 py-1.5 text-xs text-ink placeholder:text-ink-subtle focus:outline-none focus:border-forest"
            />
          </div>

          {/* Available Cooking Equipment */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-ink-muted block">
              {t('equipmentTitle')}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {equipmentOptions.map((eq) => {
                const isSelected = selectedEquipment.includes(eq);
                return (
                  <button
                    key={eq}
                    onClick={() => toggleEquipment(eq)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all border ${
                      isSelected
                        ? 'bg-forest text-white border-forest shadow-xs'
                        : 'bg-cream-100 text-ink-muted border-forest/10 hover:text-ink'
                    }`}
                  >
                    {isSelected ? '✓ ' : ''}{eq}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Primary Find Recipes Action */}
        <div className="space-y-2 pt-2">
          <button
            id="discover-find-recipes-cta"
            onClick={handleSearchTrigger}
            disabled={isLoading || ingredients.length === 0}
            className={`w-full py-3.5 px-4 rounded-full font-black text-sm text-white flex items-center justify-center gap-2 shadow-mobile-cta active:scale-98 transition-all ${
              isLoading || ingredients.length === 0
                ? 'bg-ink-subtle/50 shadow-none cursor-not-allowed'
                : 'bg-gradient-to-r from-saffron to-saffron-dark hover:opacity-95'
            }`}
          >
            <Sparkles className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>
              {isLoading
                ? t('creatingRecipesLoading')
                : ingredients.length > 0
                ? t('findRecipesBtnCount', { count: ingredients.length })
                : t('findRecipesBtn')}
            </span>
          </button>

          <button
            onClick={() => onTryExampleIngredients(['Tomatoes', 'Onions', 'Rice', 'Potatoes', 'Garlic'])}
            className="w-full py-1.5 text-center text-xs font-bold text-forest hover:text-forest-light transition-colors"
          >
            {t('samplePantryBtn')}
          </button>
        </div>
      </div>

      {/* Section 1: Instant Matches from 106 Authentic Indian Food Catalogue (Offline Ready) */}
      {ingredients.length > 0 && pantryCatalogueMatches.length > 0 && (
        <section className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-saffron/15 text-saffron-dark flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-saffron" />
              </div>
              <div>
                <h2 className="font-extrabold text-sm sm:text-base text-ink">
                  {t('pantryMatchedTitle')}
                </h2>
                <span className="text-[10px] text-ink-muted">
                  Instant matches from {INDIAN_CATALOGUE_RECIPES.length} authentic Indian recipes • 100% offline
                </span>
              </div>
            </div>
            <span className="text-[11px] font-bold text-forest bg-forest/10 px-2.5 py-0.5 rounded-full">
              {pantryCatalogueMatches.length} Matches
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {pantryCatalogueMatches.map(({ recipe, matchScore, missingIngredients }) => (
              <div key={`instant-${recipe.id}`} className="relative">
                <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1 bg-forest-dark/95 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-xs border border-white/20">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>{matchScore}% Match</span>
                  {missingIngredients.length > 0 && (
                    <span className="text-amber-300 font-normal ml-0.5">
                      • {missingIngredients.length} missing
                    </span>
                  )}
                </div>

                <RecipeCard
                  recipe={recipe}
                  onSelect={onSelectRecipe}
                  onStartCookingDirect={onStartCooking}
                  isSaved={savedRecipeIds.has(recipe.id)}
                  onToggleSave={onToggleSave}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 2: AI-Crafted Custom Recipes (from Gemini) */}
      {recipes && recipes.length > 0 && (
        <section className="space-y-3 pt-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-forest text-saffron flex items-center justify-center">
              <ChefHat className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm sm:text-base text-ink">
                {t('recipeSuggestionsTitle')}
              </h2>
              <span className="text-[10px] text-ink-muted">
                {recipes.length} custom AI recipes generated by Gemini
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onSelect={onSelectRecipe}
                onStartCookingDirect={onStartCooking}
                isSaved={savedRecipeIds.has(recipe.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
