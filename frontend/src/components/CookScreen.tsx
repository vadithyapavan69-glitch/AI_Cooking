import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Flame,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Square,
  SkipForward,
  SkipBack,
  ChevronRight,
  X,
  Mic,
  MicOff,
  AlertCircle,
  CheckCircle2,
  Bookmark,
  Star,
  Plus,
  Minus,
  ChefHat,
  ArrowRight,
  ShieldCheck,
  Eye,
  Sparkles
} from 'lucide-react';
import { Recipe, CookingStep, CookingSubStep, SupportedLanguage, RecipeRatingSummary } from '../types/recipe.js';
import { useLanguage } from '../i18n/LanguageContext.js';
import { useCookingTimer } from '../hooks/useCookingTimer.js';
import { AnimatedBowlTimer } from './AnimatedBowlTimer.js';
import { CookingVisualPlayer } from './cooking3d/CookingVisualPlayer.js';
import {
  speakCookingInstruction,
  speakWelcomeAnnouncement,
  speakIngredientsAnnouncement,
  speakTimerStartAnnouncement,
  speakTimerCompleteAnnouncement,
  speakStepCompleteAnnouncement,
  speakHeatAdjustmentAnnouncement,
  speakRecipeCompleteAnnouncement,
  speakSubStepInstruction,
  translateCookingText,
  translateIngredientName,
  pretranslateRecipeSteps,
  getLocalizedRecipeName,
  getLocalizedStepInstruction,
  buildWelcomeAnnouncement,
  buildHeatAdjustmentAnnouncement
} from '../services/cookingGuidanceService.js';

interface CookScreenProps {
  recipe: Recipe | null;
  onExitCooking: () => void;
  onFinishCooking: (recipe: Recipe) => void;
  onSelectRecipeToCook: (recipe: Recipe) => void;
  savedRecipes: Recipe[];
  communityRecipes?: Recipe[];
  onOpenDiscover: () => void;
  onOpenSavedVault: () => void;
  isSaved: boolean;
  onToggleSave: (recipe: Recipe, e?: React.MouseEvent) => void;
  onOpenRateModal: (recipe: Recipe) => void;
  speak: (text: string, language?: SupportedLanguage) => void;
  stopSpeech?: () => void;
  pauseSpeech?: () => void;
  resumeSpeech?: () => void;
  replaySpeech?: () => void;
  isSpeaking: boolean;
  isPaused?: boolean;
  playbackState?: 'idle' | 'speaking' | 'paused';
  isMuted: boolean;
  onToggleMute: () => void;
  speechRate?: number;
  onSetSpeechRate?: (rate: number) => void;
  speechVolume?: number;
  onSetSpeechVolume?: (volume: number) => void;
  hasNativeVoice?: boolean;
  isFallbackVoiceActive?: boolean;
  allowFallbackVoice?: boolean;
  onToggleFallbackVoice?: (allow: boolean) => void;
  isListening: boolean;
  onToggleSpeechRecognition: () => void;
  lastVoiceCommand?: 'repeat' | 'pause' | 'resume' | 'next' | 'prev' | 'stop' | null;
  clearVoiceCommand?: () => void;
  isVoiceAvailable?: boolean;
  deviceVoiceLimitationNotice?: string | null;
  selectedVoice?: SpeechSynthesisVoice | null;
}

export const CookScreen: React.FC<CookScreenProps> = ({
  recipe,
  onExitCooking,
  onFinishCooking,
  onSelectRecipeToCook,
  savedRecipes,
  communityRecipes = [],
  onOpenDiscover,
  onOpenSavedVault,
  isSaved,
  onToggleSave,
  onOpenRateModal,
  speak,
  stopSpeech,
  pauseSpeech,
  resumeSpeech,
  replaySpeech,
  isSpeaking,
  isPaused = false,
  playbackState = 'idle',
  isMuted,
  onToggleMute,
  speechRate = 0.88,
  onSetSpeechRate,
  speechVolume = 1.0,
  onSetSpeechVolume,
  hasNativeVoice = true,
  isFallbackVoiceActive = false,
  allowFallbackVoice = false,
  onToggleFallbackVoice,
  isListening,
  onToggleSpeechRecognition,
  lastVoiceCommand,
  clearVoiceCommand,
  isVoiceAvailable = true,
  deviceVoiceLimitationNotice,
  selectedVoice
}) => {
  const { language, t } = useLanguage();

  // Servings multiplier state
  const baseServings = recipe?.servings || 2;
  const [servings, setServings] = useState<number>(baseServings);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [showExitConfirm, setShowExitConfirm] = useState<boolean>(false);
  const [visualJudgmentConfirmed, setVisualJudgmentConfirmed] = useState<Record<number, boolean>>({});
  const [showDonenessWarning, setShowDonenessWarning] = useState<boolean>(false);
  const [showVoiceHelpModal, setShowVoiceHelpModal] = useState<boolean>(false);
  const [activeSubStep, setActiveSubStep] = useState<CookingSubStep | null>(null);

  // Auto-Voice Guidance toggle & debounced voice locks
  const [autoVoiceEnabled, setAutoVoiceEnabled] = useState<boolean>(true);
  const hasAnnouncedWelcomeRef = useRef<boolean>(false);
  const isSpeechDebounceRef = useRef<number>(0);

  // Multilingual cooking guidance state (One source of truth: language)
  const [displayedInstruction, setDisplayedInstruction] = useState<string>('');
  const [displayedTip, setDisplayedTip] = useState<string | undefined>(undefined);
  const [displayedNextInstruction, setDisplayedNextInstruction] = useState<string | undefined>(undefined);
  const lastSpokenKeyRef = useRef<string>('');

  // Stop speech when unmounting or navigating away
  useEffect(() => {
    return () => {
      if (stopSpeech) stopSpeech();
    };
  }, [stopSpeech]);

  // Sync base servings when recipe changes
  useEffect(() => {
    if (recipe) {
      setServings(recipe.servings || 2);
      setCurrentStepIndex(0);
      setActiveSubStep(null);
      setVisualJudgmentConfirmed({});
      setShowDonenessWarning(false);
      lastSpokenKeyRef.current = '';
      hasAnnouncedWelcomeRef.current = false;
    }
  }, [recipe?.id]);

  // Reset active sub-step when step index changes
  useEffect(() => {
    setActiveSubStep(null);
  }, [currentStepIndex]);

  // Pre-translate upcoming steps in background when recipe or language changes
  useEffect(() => {
    if (recipe && recipe.steps && language !== 'en') {
      pretranslateRecipeSteps(recipe.steps, language);
    }
  }, [recipe?.id, language]);

  const scaleFactor = servings / (recipe?.servings || 2 || 1);

  // Scale ingredient quantities dynamically
  const scaleQuantity = (qtyStr: string): string => {
    if (scaleFactor === 1 || !qtyStr) return qtyStr;
    return qtyStr.replace(/(\d+(?:\.\d+)?|\d+\/\d+)/g, (match) => {
      let num = 0;
      if (match.includes('/')) {
        const [n, d] = match.split('/');
        num = parseFloat(n) / parseFloat(d);
      } else {
        num = parseFloat(match);
      }
      if (isNaN(num)) return match;
      const scaled = num * scaleFactor;
      return Number(scaled.toFixed(2)).toString();
    });
  };

  const steps = recipe?.steps || [];
  const totalSteps = steps.length;
  const currentStep = steps[currentStepIndex];
  const nextStep = currentStepIndex + 1 < totalSteps ? steps[currentStepIndex + 1] : null;

  // Visual judgment check detector
  const isVisualJudgmentStep = useMemo(() => {
    if (!currentStep) return false;
    const text = (currentStep.instruction + ' ' + (currentStep.tips || '')).toLowerCase();
    return (
      text.includes('golden') ||
      text.includes('brown') ||
      text.includes('soft') ||
      text.includes('tender') ||
      text.includes('thick') ||
      text.includes('boil') ||
      text.includes('blister') ||
      text.includes('separate') ||
      text.includes('cook through') ||
      text.includes('ఎర్రగా') ||
      text.includes('ఉడికేవరకు') ||
      text.includes('గుజ్జుగా') ||
      text.includes('सुनहरा') ||
      text.includes('नरम') ||
      text.includes('गाढ़ा')
    );
  }, [currentStep]);

  // Cooking Timer Hook - Timer start & completion announcements in selected language (Rule 7)
  const timer = useCookingTimer({
    steps,
    currentStepIndex,
    onTimerStart: (durationSec) => {
      if (autoVoiceEnabled && !isMuted) {
        speakTimerStartAnnouncement({
          durationSeconds: durationSec,
          language,
          speakFn: speak,
          isMuted: false
        });
      }
    },
    onStepComplete: async (stepIdx) => {
      if (autoVoiceEnabled && !isMuted) {
        if (nextStep) {
          const nextInst = getLocalizedStepInstruction(nextStep, language);
          speakTimerCompleteAnnouncement({
            nextStepInstruction: nextInst,
            language,
            speakFn: speak,
            isMuted: false
          });
        } else if (recipe) {
          speakRecipeCompleteAnnouncement({
            recipeName: getLocalizedRecipeName(recipe, language),
            language,
            speakFn: speak,
            isMuted: false
          });
        }
      }
    }
  });

  // Centralized instruction display and voice announcement
  // Language switching (Rule 6): Updates current & upcoming displayed instructions and speaks in new language
  useEffect(() => {
    if (!recipe || !currentStep) {
      setDisplayedInstruction('');
      setDisplayedTip(undefined);
      setDisplayedNextInstruction(undefined);
      return;
    }

    let isCancelled = false;
    const speechKey = `${recipe.id}_s${currentStepIndex}_${language}`;

    const updateAndAnnounce = async () => {
      // 1. Immediately obtain localized instruction
      const immediateInst = getLocalizedStepInstruction(currentStep, language);
      if (!isCancelled) {
        setDisplayedInstruction(immediateInst);
      }
      const transInst = await translateCookingText(currentStep.instruction, language);
      if (!isCancelled && transInst) {
        setDisplayedInstruction(transInst);
      }

      if (currentStep.tips) {
        const transTip = (language === 'te' && currentStep.tipsTe)
          ? currentStep.tipsTe
          : (language === 'hi' && currentStep.tipsHi)
          ? currentStep.tipsHi
          : await translateCookingText(currentStep.tips, language);
        if (!isCancelled) setDisplayedTip(transTip);
      } else {
        if (!isCancelled) setDisplayedTip(undefined);
      }

      if (nextStep) {
        const immediateNext = getLocalizedStepInstruction(nextStep, language);
        if (!isCancelled) setDisplayedNextInstruction(immediateNext);
        const transNext = await translateCookingText(nextStep.instruction, language);
        if (!isCancelled && transNext) setDisplayedNextInstruction(transNext);
      } else {
        if (!isCancelled) setDisplayedNextInstruction(undefined);
      }

      // 2. Announce instruction if autoVoice is enabled, not muted, and not already spoken for this step+language
      if (autoVoiceEnabled && lastSpokenKeyRef.current !== speechKey) {
        lastSpokenKeyRef.current = speechKey;

        if (!isMuted) {
          let welcomePrefix = '';
          if (currentStepIndex === 0 && !hasAnnouncedWelcomeRef.current) {
            hasAnnouncedWelcomeRef.current = true;
            welcomePrefix = buildWelcomeAnnouncement(getLocalizedRecipeName(recipe, language), language) + ' ';
          }

          await speakCookingInstruction({
            step: {
              stepNumber: currentStepIndex + 1,
              totalSteps,
              instruction: currentStep.instruction,
              instructionTe: currentStep.instructionTe,
              instructionHi: currentStep.instructionHi,
              tips: currentStep.tips,
              tipsTe: currentStep.tipsTe,
              tipsHi: currentStep.tipsHi,
              heatLevel: currentStep.heatLevel
            },
            language,
            speakFn: speak,
            prefixType: 'step',
            customPrefix: welcomePrefix || undefined,
            displayedInstructionOverride: transInst || immediateInst,
            announceTips: true,
            announceHeat: Boolean(currentStep.heatLevel),
            isMuted: false
          });
        }
      }
    };

    updateAndAnnounce();

    return () => {
      isCancelled = true;
    };
  }, [currentStepIndex, recipe?.id, language, isMuted, autoVoiceEnabled, totalSteps, speak]);

  // Voice Command Listener
  useEffect(() => {
    if (!lastVoiceCommand) return;

    if (lastVoiceCommand === 'pause') {
      timer.pauseTimer();
      handlePauseVoice();
    } else if (lastVoiceCommand === 'resume') {
      timer.resumeTimer();
      handleResumeVoice();
    } else if (lastVoiceCommand === 'repeat') {
      handleRepeat();
    } else if (lastVoiceCommand === 'next') {
      handleNext();
    } else if (lastVoiceCommand === 'prev') {
      handlePrev();
    } else if (lastVoiceCommand === 'stop') {
      handleStopVoice();
      setShowExitConfirm(true);
    }

    if (clearVoiceCommand) {
      clearVoiceCommand();
    }
  }, [lastVoiceCommand]);

  const handleRepeat = async () => {
    const now = Date.now();
    if (now - isSpeechDebounceRef.current < 250) return;
    isSpeechDebounceRef.current = now;

    if (currentStep) {
      const activeText = activeSubStep
        ? (language === 'te' && activeSubStep.instructionTe ? activeSubStep.instructionTe : activeSubStep.instruction)
        : displayedInstruction;

      await speakCookingInstruction({
        step: {
          stepNumber: currentStepIndex + 1,
          totalSteps,
          instruction: currentStep.instruction,
          instructionTe: currentStep.instructionTe,
          instructionHi: currentStep.instructionHi,
          tips: currentStep.tips,
          tipsTe: currentStep.tipsTe,
          tipsHi: currentStep.tipsHi,
          heatLevel: currentStep.heatLevel
        },
        language,
        speakFn: speak,
        prefixType: 'step',
        displayedInstructionOverride: activeText,
        announceTips: true,
        announceHeat: Boolean(currentStep.heatLevel),
        isMuted: false
      });
    }
  };

  const handlePlayVoice = async () => {
    const now = Date.now();
    if (now - isSpeechDebounceRef.current < 250) return;
    isSpeechDebounceRef.current = now;

    if (isPaused && resumeSpeech) {
      resumeSpeech();
    } else if (currentStep) {
      const activeText = activeSubStep
        ? (language === 'te' && activeSubStep.instructionTe ? activeSubStep.instructionTe : activeSubStep.instruction)
        : displayedInstruction;

      await speakCookingInstruction({
        step: {
          stepNumber: currentStepIndex + 1,
          totalSteps,
          instruction: currentStep.instruction,
          instructionTe: currentStep.instructionTe,
          instructionHi: currentStep.instructionHi,
          tips: currentStep.tips,
          tipsTe: currentStep.tipsTe,
          tipsHi: currentStep.tipsHi,
          heatLevel: currentStep.heatLevel
        },
        language,
        speakFn: speak,
        prefixType: 'step',
        displayedInstructionOverride: activeText,
        announceTips: true,
        announceHeat: Boolean(currentStep.heatLevel),
        isMuted: false
      });
    }
  };

  const handlePauseVoice = () => {
    if (pauseSpeech) pauseSpeech();
  };

  const handleResumeVoice = () => {
    if (resumeSpeech) resumeSpeech();
  };

  const handleStopVoice = () => {
    if (stopSpeech) stopSpeech();
  };

  const handleAnnounceIngredients = () => {
    if (!recipe?.ingredients || recipe.ingredients.length === 0) return;
    const now = Date.now();
    if (now - isSpeechDebounceRef.current < 350) return;
    isSpeechDebounceRef.current = now;

    const items = recipe.ingredients.map((ing) => ({
      name: ing.name,
      quantity: scaleQuantity(ing.quantity)
    }));

    speakIngredientsAnnouncement({
      ingredients: items,
      language,
      speakFn: speak,
      isMuted: false
    });
  };

  const handleNext = () => {
    // If step requires visual judgment and user hasn't checked it, prompt them
    if (isVisualJudgmentStep && !visualJudgmentConfirmed[currentStepIndex]) {
      setShowDonenessWarning(true);
      return;
    }
    setShowDonenessWarning(false);

    if (currentStepIndex + 1 < totalSteps) {
      if (autoVoiceEnabled && !isMuted) {
        speakStepCompleteAnnouncement({
          nextStepNumber: currentStepIndex + 2,
          totalSteps,
          language,
          speakFn: speak,
          isMuted: false
        });
      }
      setCurrentStepIndex((prev) => prev + 1);
    } else if (recipe) {
      if (!isMuted) {
        speakRecipeCompleteAnnouncement({
          recipeName: getLocalizedRecipeName(recipe, language),
          language,
          speakFn: speak,
          isMuted: false
        });
      }
      onFinishCooking(recipe);
    }
  };

  const handlePrev = () => {
    setShowDonenessWarning(false);
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const toggleConfirmDoneness = () => {
    setVisualJudgmentConfirmed((prev) => ({
      ...prev,
      [currentStepIndex]: !prev[currentStepIndex]
    }));
    setShowDonenessWarning(false);
  };

  const overallProgressPercent = totalSteps > 0 ? Math.round(((currentStepIndex + 1) / totalSteps) * 100) : 0;

  // -------------------------------------------------------------
  // STATE A: NO ACTIVE RECIPE SELECTED
  // Display helpful recipe picker
  // -------------------------------------------------------------
  if (!recipe) {
    return (
      <div className="space-y-6 pb-20 animate-fadeIn">
        <div className="bg-surface rounded-app p-5 sm:p-7 shadow-mobile-card border border-forest/10 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-forest-surface text-forest flex items-center justify-center">
            <ChefHat className="w-6 h-6 text-forest" />
          </div>

          <div>
            <h1 className="text-xl sm:text-2xl font-black text-ink tracking-tight">
              {t('chooseRecipeToCook')}
            </h1>
            <p className="text-xs sm:text-sm text-ink-muted mt-1 leading-relaxed">
              {t('noActiveRecipePrompt')}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              onClick={onOpenSavedVault}
              className="px-5 py-2.5 rounded-full bg-forest text-white text-xs font-bold flex items-center gap-2 shadow-xs active:scale-95 hover:bg-forest-light"
            >
              <Bookmark className="w-4 h-4 fill-saffron text-saffron" />
              <span>{t('pickFromSaved')} ({savedRecipes.length})</span>
            </button>

            <button
              onClick={onOpenDiscover}
              className="px-5 py-2.5 rounded-full bg-cream-200 text-forest text-xs font-bold flex items-center gap-2 border border-forest/15 active:scale-95 hover:bg-cream-300"
            >
              <Flame className="w-4 h-4 text-saffron" />
              <span>{t('pickFromDiscover')}</span>
            </button>
          </div>
        </div>

        {/* Saved Recipes Quick Pick Grid */}
        {savedRecipes.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-extrabold text-sm sm:text-base text-ink flex items-center gap-1.5">
              <Bookmark className="w-4 h-4 text-saffron fill-saffron" />
              <span>{t('vaultTitle')}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {savedRecipes.slice(0, 4).map((r) => (
                <div
                  key={r.id}
                  onClick={() => onSelectRecipeToCook(r)}
                  className="bg-surface rounded-2xl p-3 border border-forest/10 hover:border-forest/25 transition-all shadow-xs cursor-pointer active:scale-[0.99] flex gap-3 items-center group"
                >
                  <img
                    src={r.imageUrl}
                    alt={r.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 bg-cream-200"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] text-ink-muted uppercase font-bold tracking-wider">
                      {r.totalTimeMinutes}m • {r.difficulty}
                    </span>
                    <h3 className="font-extrabold text-xs sm:text-sm text-ink truncate group-hover:text-forest">
                      {r.name}
                    </h3>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectRecipeToCook(r);
                    }}
                    className="px-3 py-1.5 rounded-full bg-forest text-white text-xs font-bold shrink-0 flex items-center gap-1"
                  >
                    <Flame className="w-3 h-3 text-saffron fill-saffron" />
                    <span>{t('cookNow')}</span>
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Community / Recommended Recipes Quick Pick */}
        {communityRecipes.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-extrabold text-sm sm:text-base text-ink flex items-center gap-1.5">
              <ChefHat className="w-4 h-4 text-forest" />
              <span>{t('trendingRecipes')}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {communityRecipes.slice(0, 4).map((r) => (
                <div
                  key={r.id}
                  onClick={() => onSelectRecipeToCook(r)}
                  className="bg-surface rounded-2xl p-3 border border-forest/10 hover:border-forest/25 transition-all shadow-xs cursor-pointer active:scale-[0.99] flex gap-3 items-center group"
                >
                  <img
                    src={r.imageUrl}
                    alt={r.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 bg-cream-200"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] text-ink-muted uppercase font-bold tracking-wider">
                      {r.totalTimeMinutes}m • {r.difficulty}
                    </span>
                    <h3 className="font-extrabold text-xs sm:text-sm text-ink truncate group-hover:text-forest">
                      {r.name}
                    </h3>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectRecipeToCook(r);
                    }}
                    className="px-3 py-1.5 rounded-full bg-forest text-white text-xs font-bold shrink-0 flex items-center gap-1"
                  >
                    <Flame className="w-3 h-3 text-saffron fill-saffron" />
                    <span>{t('cookNow')}</span>
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // -------------------------------------------------------------
  // STATE B: ACTIVE RECIPE COOKING MODE
  // Fully guided instruction counter, dynamic timer, bowl animation
  // -------------------------------------------------------------
  return (
    <div className="space-y-4 pb-24 animate-fadeIn">
      {/* Top Recipe Header Bar */}
      <div className="bg-surface rounded-app p-4 shadow-mobile-card border border-forest/10 space-y-3">
        <div className="flex items-center justify-between gap-2">
          {/* Exit Button */}
          <button
            onClick={() => setShowExitConfirm(true)}
            className="flex items-center gap-1 px-3 py-1 rounded-full bg-cream-100 hover:bg-cream-200 text-ink-muted text-xs font-bold active:scale-95 transition-all border border-forest/10"
          >
            <X className="w-3.5 h-3.5" />
            <span>{t('close')}</span>
          </button>

          {/* Active Recipe Header Title */}
          <div className="text-center flex-1 min-w-0 px-2">
            <span className="text-[9px] font-black text-saffron uppercase tracking-widest block leading-none">
              {t('cookingModeTitle')}
            </span>
            <h1 className="text-xs sm:text-sm font-extrabold text-forest truncate block leading-snug mt-0.5">
              {getLocalizedRecipeName(recipe, language)}
            </h1>
            {language !== 'en' && recipe.name !== getLocalizedRecipeName(recipe, language) && (
              <span className="text-[10px] text-ink-muted/80 truncate block leading-none">
                {recipe.name}
              </span>
            )}
          </div>

          {/* Top Quick Actions: Save & Rate */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={(e) => onToggleSave(recipe, e)}
              className={`p-1.5 rounded-full border transition-all active:scale-90 ${
                isSaved
                  ? 'bg-saffron text-white border-saffron'
                  : 'bg-cream-100 text-ink-muted border-forest/10 hover:text-saffron'
              }`}
              title={isSaved ? t('savedOffline') : t('saveRecipe')}
              aria-label={t('saveRecipe')}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} />
            </button>

            <button
              onClick={() => onOpenRateModal(recipe)}
              className="p-1.5 rounded-full bg-cream-100 text-amber-700 hover:text-amber-800 border border-forest/10 active:scale-90 transition-all"
              title={t('writeReviewTitle')}
              aria-label={t('writeReviewTitle')}
            >
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            </button>
          </div>
        </div>

        {/* Overall Recipe Progress Bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-bold text-ink-muted">
            <span>{t('stepCounter', { current: currentStepIndex + 1, total: totalSteps })}</span>
            <span>{overallProgressPercent}% {t('totalTime')}</span>
          </div>
          <div className="w-full bg-cream-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-forest h-full transition-all duration-300 rounded-full"
              style={{ width: `${overallProgressPercent}%` }}
            />
          </div>
        </div>

        {/* Servings Scaler within Cook Mode */}
        <div className="pt-2 border-t border-forest/10 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 font-bold text-ink-muted">
            <span>{t('servings')}:</span>
            <span className="text-forest font-extrabold text-sm">{servings}</span>
          </div>

          <div className="flex items-center gap-1 bg-cream-100 p-0.5 rounded-full border border-forest/10">
            <button
              onClick={() => setServings((prev) => Math.max(1, prev - 1))}
              disabled={servings <= 1}
              className="w-6 h-6 rounded-full bg-white shadow-xs flex items-center justify-center font-bold text-ink hover:text-forest disabled:opacity-40"
              title="Decrease servings"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="px-2 text-xs font-bold text-forest">{servings}p</span>
            <button
              onClick={() => setServings((prev) => Math.min(12, prev + 1))}
              disabled={servings >= 12}
              className="w-6 h-6 rounded-full bg-white shadow-xs flex items-center justify-center font-bold text-ink hover:text-forest disabled:opacity-40"
              title="Increase servings"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Voice Assistant Fallback notice if device lacks genuine voice */}
      {!isVoiceAvailable && language === 'te' && (
        <div className="bg-amber-50 text-amber-950 border border-amber-300 rounded-2xl p-3.5 text-xs space-y-2 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-black text-amber-900">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>తెలుగు వాయిస్ సమాచారం (Telugu Voice Notice)</span>
            </div>
            <button
              onClick={() => setShowVoiceHelpModal((prev) => !prev)}
              className="text-[11px] font-bold text-amber-800 underline hover:text-amber-950"
            >
              {showVoiceHelpModal ? 'వివరాలు దాచు' : 'వాయిస్ ఎలా ఆన్ చేయాలి?'}
            </button>
          </div>

          <p className="text-[11px] leading-relaxed text-amber-900 font-medium">
            ఈ పరికరంలో బ్రౌజర్ తెలుగు వాయిస్ (te-IN) గుర్తించలేదు. తెలుగులో వంట సూచనలు క్రింద స్క్రీన్‌పై 100% స్పష్టమైన తెలుగు లిపిలో ఉన్నాయి. తప్పుగా ఇంగ్లీష్ మాట్లాడకుండా ఆడియో నిలిపివేయబడింది.
          </p>

          {showVoiceHelpModal && (
            <div className="bg-white/90 p-3 rounded-xl border border-amber-200 text-[11px] space-y-1.5 text-ink">
              <p className="font-bold text-forest">విండోస్ లేదా క్రోమ్‌లో తెలుగు వాయిస్ ఆన్ చేయు విధానం:</p>
              <ol className="list-decimal pl-4 space-y-1 text-ink-muted">
                <li>
                  <strong>Windows Settings:</strong> Start &gt; Settings &gt; Time &amp; Language &gt; <strong>Speech</strong> తెరవండి.
                </li>
                <li>
                  <strong>వాయిస్ డౌన్‌లోడ్:</strong> 'Manage voices' కింద <strong>Add voices</strong> పై క్లిక్ చేసి <strong>Telugu (India)</strong> ను ఇన్‌స్టాల్ చేయండి.
                </li>
                <li>
                  <strong>లేదా Microsoft Edge వాడండి:</strong> మైక్రోసాఫ్ట్ ఎడ్జ్ బ్రౌజర్‌లో <em>"Microsoft Mohan Online (Natural) - Telugu"</em> ఉచితంగా ముందే ఇన్‌స్టాల్ అయి ఉంటుంది.
                </li>
              </ol>
            </div>
          )}
        </div>
      )}

      {!isVoiceAvailable && language === 'hi' && (
        <div className="bg-amber-50 text-amber-950 border border-amber-300 rounded-2xl p-3 text-xs flex items-center gap-2 font-medium">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>इस डिवाइस पर हिंदी वॉइस (hi-IN) उपलब्ध नहीं है। स्क्रीन पर हिंदी निर्देश 100% सक्रिय हैं।</span>
        </div>
      )}

      {/* Dedicated Audio Voice Controls (Play, Pause, Resume, Stop, Replay, Auto-Voice, Speed, Volume, Ingredients) */}
      <div className="bg-cream-50 rounded-2xl p-3 border border-forest/10 space-y-2.5 shadow-xs">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs font-bold text-forest">
            <Volume2 className="w-4 h-4 text-saffron shrink-0" />
            <span>
              {language === 'te'
                ? 'వాయిస్ నియంత్రణలు (Voice Controls)'
                : language === 'hi'
                ? 'वॉयस कंट्रोल्स (Voice Controls)'
                : 'Voice Controls'}
            </span>
            {hasNativeVoice ? (
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                <span className="truncate max-w-[120px]">{selectedVoice?.name ? selectedVoice.name.split(' ')[0] : 'te-IN'}</span>
              </span>
            ) : isFallbackVoiceActive ? (
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-extrabold flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                <span>{language === 'te' ? 'ఫాల్‌బ్యాక్ వాయిస్' : 'Fallback Voice'}</span>
              </span>
            ) : (
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-extrabold">
                {language === 'te' ? 'వాయిస్ అందుబాటులో లేదు' : 'No Native Voice'}
              </span>
            )}
          </div>

          {/* Auto-Voice Toggle Pill */}
          <button
            onClick={() => setAutoVoiceEnabled(!autoVoiceEnabled)}
            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold flex items-center gap-1 border transition-all ${
              autoVoiceEnabled
                ? 'bg-forest/15 border-forest/30 text-forest'
                : 'bg-white border-ink/15 text-ink-subtle'
            }`}
            title="Toggle automatic voice guidance for steps"
          >
            <Sparkles className="w-3 h-3 text-saffron" />
            <span>
              {language === 'te'
                ? `ఆటో-వాయిస్: ${autoVoiceEnabled ? 'ఆన్' : 'ఆఫ్'}`
                : language === 'hi'
                ? `ऑटो-वॉइस: ${autoVoiceEnabled ? 'चालू' : 'बंद'}`
                : `Auto-Voice: ${autoVoiceEnabled ? 'ON' : 'OFF'}`}
            </span>
          </button>
        </div>

        {/* Primary Controls Row: Play, Pause, Resume, Stop, Replay, Mute */}
        <div className="flex items-center justify-between gap-1.5 pt-0.5">
          {/* Play Button */}
          <button
            onClick={handlePlayVoice}
            disabled={isSpeaking}
            className={`flex-1 h-9 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
              isSpeaking
                ? 'bg-cream-200 text-ink-subtle opacity-50 cursor-not-allowed'
                : 'bg-forest text-white hover:bg-forest-dark active:scale-95 shadow-xs'
            }`}
            title="Play / Speak Current Step"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{language === 'te' ? 'ప్లే' : language === 'hi' ? 'प्ले' : 'Play'}</span>
          </button>

          {/* Pause Button */}
          <button
            onClick={handlePauseVoice}
            disabled={!isSpeaking}
            className={`flex-1 h-9 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
              !isSpeaking
                ? 'bg-cream-200 text-ink-subtle opacity-50 cursor-not-allowed'
                : 'bg-amber-600 text-white hover:bg-amber-700 active:scale-95 shadow-xs'
            }`}
            title="Pause Voice"
          >
            <Pause className="w-3.5 h-3.5 fill-current" />
            <span>{language === 'te' ? 'పాజ్' : language === 'hi' ? 'रोकें' : 'Pause'}</span>
          </button>

          {/* Resume Button */}
          <button
            onClick={handleResumeVoice}
            disabled={!isPaused}
            className={`flex-1 h-9 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
              !isPaused
                ? 'bg-cream-200 text-ink-subtle opacity-50 cursor-not-allowed'
                : 'bg-emerald-600 text-white hover:bg-emerald-700 active:scale-95 shadow-xs'
            }`}
            title="Resume Voice"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{language === 'te' ? 'రెజ్యూమ్' : language === 'hi' ? 'जारी रखें' : 'Resume'}</span>
          </button>

          {/* Stop Button */}
          <button
            onClick={handleStopVoice}
            disabled={!isSpeaking && !isPaused}
            className={`flex-1 h-9 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all ${
              !isSpeaking && !isPaused
                ? 'bg-cream-200 text-ink-subtle opacity-50 cursor-not-allowed'
                : 'bg-rose-600 text-white hover:bg-rose-700 active:scale-95 shadow-xs'
            }`}
            title="Stop Speech"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
            <span>{language === 'te' ? 'ఆపు' : language === 'hi' ? 'बंद' : 'Stop'}</span>
          </button>

          {/* Replay Button */}
          <button
            onClick={handleRepeat}
            className="flex-1 h-9 rounded-xl bg-saffron text-white hover:bg-saffron-dark font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-xs"
            title="Replay Current Step"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>{language === 'te' ? 'మళ్లీ' : language === 'hi' ? 'दोहराएं' : 'Replay'}</span>
          </button>

          {/* Mute / Unmute */}
          <button
            onClick={onToggleMute}
            className={`w-9 h-9 rounded-xl flex items-center justify-center border shrink-0 transition-all ${
              isMuted
                ? 'bg-rose-50 border-rose-200 text-rose-600'
                : 'bg-cream-100 border-forest/15 text-forest hover:bg-cream-200'
            }`}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Secondary Row: Listen Ingredients, Speed (Rate) Presets, Volume */}
        <div className="flex items-center justify-between gap-2 flex-wrap pt-1 border-t border-forest/10 text-xs">
          {/* Quick Action: Listen to Ingredients & Quantities */}
          <button
            onClick={handleAnnounceIngredients}
            className="px-2.5 py-1 rounded-xl bg-forest-surface hover:bg-forest/15 text-forest font-bold text-[11px] flex items-center gap-1.5 transition-all shadow-2xs active:scale-95"
            title="Listen to all required ingredients and quantities"
          >
            <Volume2 className="w-3.5 h-3.5 text-forest" />
            <span>{language === 'te' ? 'కావలసిన పదార్థాలు వినండి' : language === 'hi' ? 'सामग्री सुनें' : 'Listen Ingredients'}</span>
          </button>

          <div className="flex items-center gap-3">
            {/* Rate / Speed selector (0.75x, 0.88x recommended home-cook cadence, 1.0x, 1.15x) */}
            {onSetSpeechRate && (
              <div className="flex items-center gap-1 text-[11px] font-bold">
                <span className="text-[10px] text-ink-subtle mr-0.5">{language === 'te' ? 'వేగం:' : 'Speed:'}</span>
                {[0.75, 0.88, 1.0, 1.15].map((r) => (
                  <button
                    key={r}
                    onClick={() => onSetSpeechRate(r)}
                    className={`px-1.5 py-0.5 rounded-md transition-all ${
                      (speechRate || 0.88) === r
                        ? 'bg-forest text-white'
                        : 'bg-white text-ink-muted hover:bg-cream-200'
                    }`}
                    title={r === 0.88 ? 'Recommended calm kitchen cadence' : `${r}x speed`}
                  >
                    {r === 0.88 ? '0.88x' : `${r}x`}
                  </button>
                ))}
              </div>
            )}

            {/* Volume selector */}
            {onSetSpeechVolume && (
              <div className="hidden sm:flex items-center gap-1 text-[11px] font-bold">
                <span className="text-[10px] text-ink-subtle mr-0.5">{language === 'te' ? 'శబ్దం:' : 'Vol:'}</span>
                {[0.5, 0.75, 1.0].map((v) => (
                  <button
                    key={v}
                    onClick={() => onSetSpeechVolume(v)}
                    className={`px-1.5 py-0.5 rounded-md transition-all ${
                      (speechVolume || 1.0) === v
                        ? 'bg-forest text-white'
                        : 'bg-white text-ink-muted hover:bg-cream-200'
                    }`}
                  >
                    {Math.round(v * 100)}%
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Device Fallback Notice if Native Telugu Voice is Missing */}
        {!hasNativeVoice && (
          <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-[11px] leading-tight">
                  {deviceVoiceLimitationNotice ||
                    (language === 'te'
                      ? 'మీ బ్రౌజర్‌లో స్థానిక తెలుగు వాయిస్ (te-IN) లేదు. స్క్రీన్‌పై తెలుగు లిపి 100% స్పష్టంగా కనిపిస్తుంది.'
                      : 'No native voice detected.')}
                </p>
              </div>
              {onToggleFallbackVoice && (
                <button
                  onClick={() => onToggleFallbackVoice(!allowFallbackVoice)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold shrink-0 transition-all ${
                    allowFallbackVoice
                      ? 'bg-amber-600 text-white'
                      : 'bg-white border border-amber-300 text-amber-900 hover:bg-amber-100'
                  }`}
                >
                  {allowFallbackVoice
                    ? (language === 'te' ? 'ఫాల్‌బ్యాక్ ఆఫ్' : 'Fallback OFF')
                    : (language === 'te' ? 'ఫాల్‌బ్యాక్ ఆన్ చేయండి' : 'Enable Fallback')}
                </button>
              )}
            </div>
          </div>
        )}
      </div>


      {/* 3D AI Cooking Visual Player for Current Step & Sub-Steps */}
      {currentStep && (
        <CookingVisualPlayer
          recipe={recipe}
          currentStepIndex={currentStepIndex}
          step={currentStep}
          totalSteps={totalSteps}
          onSubStepChange={(subStep) => {
            setActiveSubStep(subStep);
          }}
        />
      )}

      {/* Main Step Instruction Card (High-Contrast Large Typography) */}
      <div className="bg-surface rounded-app p-5 shadow-mobile-card border border-forest/10 space-y-3.5">
        <div className="flex items-center justify-between">
          <span className="px-3 py-1 rounded-full bg-forest text-white text-[11px] font-extrabold uppercase shadow-xs">
            {t('stepCounter', { current: currentStepIndex + 1, total: totalSteps })}
          </span>

          {currentStep?.heatLevel && (
            <span className="text-xs font-bold text-saffron-dark capitalize flex items-center gap-1 bg-saffron/10 px-2.5 py-0.5 rounded-full border border-saffron/20">
              <Flame className="w-3.5 h-3.5 text-saffron" />
              <span>{currentStep.heatLevel} Heat</span>
            </span>
          )}
        </div>

        {/* Sub-step indicator pill if viewing specific sub-action */}
        {activeSubStep && (
          <div className="flex items-center gap-2 pt-0.5">
            <span className="px-2.5 py-0.5 rounded-full bg-saffron/15 text-saffron-dark text-[11px] font-black uppercase tracking-wide">
              {t('subStepLabel')} {activeSubStep.subStepNumber}
            </span>
            <span className="text-xs font-extrabold text-forest truncate">
              {language === 'te' && activeSubStep.titleTe
                ? activeSubStep.titleTe
                : language === 'hi' && activeSubStep.titleHi
                ? activeSubStep.titleHi
                : activeSubStep.title}
            </span>
          </div>
        )}

        {/* Clear, readable cooking instruction */}
        <p className="text-base sm:text-xl font-black text-ink leading-snug tracking-tight">
          {activeSubStep
            ? (language === 'te' && activeSubStep.instructionTe
                ? activeSubStep.instructionTe
                : language === 'hi' && activeSubStep.instructionHi
                ? activeSubStep.instructionHi
                : activeSubStep.instruction)
            : displayedInstruction || getLocalizedStepInstruction(currentStep, language)}
        </p>

        {/* Ingredients used for this specific step (with scaled quantities) */}
        {currentStep?.ingredientsUsed && currentStep.ingredientsUsed.length > 0 && (
          <div className="pt-2 border-t border-forest/10 space-y-1">
            <span className="text-[10px] font-extrabold uppercase text-ink-subtle tracking-wider block">
              {t('ingredientsUsedThisStep')}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {currentStep.ingredientsUsed.map((ingName, idx) => {
                const matchItem = recipe.ingredients.find(
                  (i) => i.name.toLowerCase() === ingName.toLowerCase()
                );
                const displayQty = matchItem ? scaleQuantity(matchItem.quantity) : '';
                return (
                  <span
                    key={`${ingName}-${idx}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-forest-surface text-forest-dark font-bold text-xs shadow-xs"
                  >
                    <span>{translateIngredientName(ingName, language)}</span>
                    {displayQty && <span className="text-[10px] text-forest/70 font-semibold">({displayQty})</span>}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Chef Tip */}
        {(displayedTip || currentStep?.tips) && (
          <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-950 space-y-0.5 leading-relaxed">
            <span className="font-extrabold flex items-center gap-1 text-amber-900">
              💡 {t('chefTip')}:
            </span>
            <p>{displayedTip || currentStep?.tips}</p>
          </div>
        )}

        {/* Visual Judgment Doneness Confirmation Button */}
        {isVisualJudgmentStep && (
          <div className="pt-2 border-t border-forest/10 space-y-1.5">
            <button
              onClick={toggleConfirmDoneness}
              className={`w-full py-2.5 px-3.5 rounded-2xl text-xs font-bold flex items-center justify-between border transition-all active:scale-98 ${
                visualJudgmentConfirmed[currentStepIndex]
                  ? 'bg-emerald-50 text-emerald-900 border-emerald-300 shadow-xs'
                  : 'bg-cream-100 text-ink border-forest/15 hover:border-forest/30'
              }`}
            >
              <div className="flex items-center gap-2">
                <Eye className={`w-4 h-4 ${visualJudgmentConfirmed[currentStepIndex] ? 'text-emerald-600' : 'text-forest'}`} />
                <span>
                  {visualJudgmentConfirmed[currentStepIndex]
                    ? t('visualJudgmentConfirmed')
                    : t('confirmVisualJudgment')}
                </span>
              </div>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold border ${
                visualJudgmentConfirmed[currentStepIndex]
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-transparent border-forest/20'
              }`}>
                ✓
              </span>
            </button>

            {showDonenessWarning && (
              <p className="text-[11px] font-bold text-amber-800 bg-amber-50 p-2 rounded-xl border border-amber-200 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{t('visualJudgmentPrompt')}</span>
              </p>
            )}
          </div>
        )}
      </div>

      {/* Hero Feature: Animated Cooking Vessel & Step Timer */}
      <div className="bg-surface rounded-app p-4 shadow-mobile-card border border-forest/10 space-y-2">
        <AnimatedBowlTimer
          progressPercent={timer.progressPercent}
          timeRemainingFormatted={timer.formatTime(timer.timeRemaining)}
          durationSeconds={timer.duration}
          isTimed={Boolean(currentStep?.isTimed && timer.duration > 0)}
          isRunning={timer.isRunning}
          isPaused={timer.isPaused}
          isFinished={timer.isFinished}
          heatLevel={currentStep?.heatLevel}
        />

        {/* Food safety guidance disclaimer */}
        <p className="text-[10px] text-center text-ink-subtle leading-tight pt-1">
          {t('foodSafetyNotice')}
        </p>
      </div>

      {/* Up Next Preview Card */}
      {nextStep && (
        <div className="p-3 bg-cream-100 rounded-2xl border border-forest/10 flex items-center justify-between text-xs">
          <div className="truncate mr-2">
            <span className="text-[10px] font-extrabold text-ink-subtle uppercase block">
              {t('upNextStep', { next: currentStepIndex + 2 })}
            </span>
            <span className="text-[11px] font-semibold text-ink truncate block">
              {displayedNextInstruction || getLocalizedStepInstruction(nextStep, language)}
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-forest shrink-0" />
        </div>
      )}

      {/* Bottom Kitchen Ergonomic Controls Bar */}
      <div className="bg-surface rounded-app p-3 shadow-mobile-card border border-forest/10 space-y-2">
        <div className="flex items-center gap-2">
          {/* Previous Step */}
          <button
            onClick={handlePrev}
            disabled={currentStepIndex === 0}
            className={`w-12 h-12 rounded-full border border-forest/15 flex items-center justify-center transition-all ${
              currentStepIndex === 0
                ? 'opacity-30 cursor-not-allowed text-ink-subtle'
                : 'text-forest hover:bg-cream-100 active:scale-90'
            }`}
            title={t('previousStep')}
            aria-label={t('previousStep')}
          >
            <SkipBack className="w-5 h-5" />
          </button>

          {/* Repeat Spoken Instruction */}
          <button
            onClick={handleRepeat}
            className="w-12 h-12 rounded-full border border-forest/15 text-forest hover:bg-cream-100 flex items-center justify-center active:scale-90 transition-all"
            title={t('repeatInstruction')}
            aria-label={t('repeatInstruction')}
          >
            <Volume2 className="w-5 h-5 text-saffron" />
          </button>

          {/* Timer Play / Pause / Restart */}
          {currentStep?.isTimed && timer.duration > 0 ? (
            <button
              onClick={() => {
                if (timer.isPaused) {
                  timer.resumeTimer();
                } else if (timer.isRunning) {
                  timer.pauseTimer();
                } else {
                  timer.startTimer();
                }
              }}
              className="flex-1 h-12 rounded-full bg-forest text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-xs active:scale-95 transition-all"
            >
              {timer.isRunning && !timer.isPaused ? (
                <>
                  <Pause className="w-4 h-4 fill-white text-white" />
                  <span>{t('pauseTimer')}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white text-white" />
                  <span>{t('resumeTimer')}</span>
                </>
              )}
            </button>
          ) : (
            <button
              onClick={timer.restartStep}
              className="flex-1 h-12 rounded-full bg-cream-200 text-forest font-extrabold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t('restartStep')}</span>
            </button>
          )}

          {/* Next Step / Complete CTA */}
          <button
            onClick={handleNext}
            className="flex-1 h-12 rounded-full bg-gradient-to-r from-saffron to-saffron-dark text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-mobile-cta active:scale-95 transition-all"
          >
            <span>{currentStepIndex + 1 === totalSteps ? t('done') : t('nextStep')}</span>
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Hands-Free Voice Commands Prompt */}
        <div className="flex items-center justify-center gap-2 pt-1 text-[10px] text-ink-subtle">
          <button
            onClick={onToggleSpeechRecognition}
            className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full border transition-all ${
              isListening
                ? 'bg-rose-50 text-rose-700 border-rose-300 animate-pulse'
                : 'bg-cream-100 text-ink-muted border-forest/10 hover:text-ink'
            }`}
          >
            {isListening ? <Mic className="w-3 h-3 text-rose-600" /> : <MicOff className="w-3 h-3" />}
            <span>{isListening ? 'Voice command active: Say "Next" or "Pause"' : 'Turn on hands-free commands'}</span>
          </button>
        </div>
      </div>

      {/* Safety Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-surface rounded-app p-6 max-w-xs w-full text-center space-y-3 shadow-2xl border border-forest/15">
            <div className="w-10 h-10 mx-auto rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-ink">{t('exitCookingTitle')}</h4>
              <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                {t('exitCookingMessage')}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => setShowExitConfirm(false)}
                className="py-2.5 rounded-full border border-forest/20 text-xs font-bold text-ink hover:bg-cream-100 active:scale-95"
              >
                {t('keepCooking')}
              </button>
              <button
                onClick={() => {
                  setShowExitConfirm(false);
                  onExitCooking();
                }}
                className="py-2.5 rounded-full bg-rose-600 text-white text-xs font-bold shadow-xs active:scale-95"
              >
                {t('yesExit')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
