import React, { useState, useEffect } from 'react';
import {
  X,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  SkipBack,
  ChevronRight,
  Flame,
  Mic,
  MicOff,
  AlertCircle
} from 'lucide-react';
import { Recipe, CookingStep, SupportedLanguage } from '../types/recipe.js';
import { useCookingTimer } from '../hooks/useCookingTimer.js';
import { AnimatedBowlTimer } from './AnimatedBowlTimer.js';

interface GuidedCookingScreenProps {
  recipe: Recipe;
  onExit: () => void;
  onFinished: () => void;
  language: SupportedLanguage;
  speak: (text: string, language?: SupportedLanguage) => void;
  isSpeaking: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
  isListening: boolean;
  onToggleSpeechRecognition: () => void;
  isVoiceAvailable?: boolean;
  lastVoiceCommand?: 'repeat' | 'pause' | 'resume' | 'next' | 'prev' | 'stop' | null;
  clearVoiceCommand?: () => void;
}

export const GuidedCookingScreen: React.FC<GuidedCookingScreenProps> = ({
  recipe,
  onExit,
  onFinished,
  language,
  speak,
  isSpeaking,
  isMuted,
  onToggleMute,
  isListening,
  onToggleSpeechRecognition,
  isVoiceAvailable = true,
  lastVoiceCommand,
  clearVoiceCommand
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const totalSteps = recipe.steps.length;

  const steps = recipe.steps;
  const currentStep = steps[currentStepIndex];
  const nextStep = currentStepIndex + 1 < totalSteps ? steps[currentStepIndex + 1] : null;

  // Step Timer
  const timer = useCookingTimer({
    steps,
    currentStepIndex,
    onStepComplete: (stepIdx) => {
      const finishAnnouncement = {
        en: `Step ${stepIdx + 1} timer complete! Ready for the next instruction?`,
        te: `దశ ${stepIdx + 1} సమయం పూర్తయింది! తదుపరి దశకు వెళ్దామా?`,
        hi: `स्टेप ${stepIdx + 1} का समय पूरा हुआ! क्या अगले स्टेप के लिए तैयार हैं?`
      };
      speak(finishAnnouncement[language] || finishAnnouncement.en, language);
    }
  });

  // Announce instruction when step initializes
  useEffect(() => {
    if (!currentStep) return;

    const prefix = {
      en: `Step ${currentStepIndex + 1}. `,
      te: `దశ ${currentStepIndex + 1}. `,
      hi: `स्टेप ${currentStepIndex + 1}. `
    };

    const textToSpeak = `${prefix[language] || prefix.en}${currentStep.instruction}`;
    speak(textToSpeak, language);
  }, [currentStepIndex, language]);

  // Voice Command Execution
  useEffect(() => {
    if (!lastVoiceCommand) return;

    if (lastVoiceCommand === 'pause') {
      timer.pauseTimer();
    } else if (lastVoiceCommand === 'resume') {
      timer.resumeTimer();
    } else if (lastVoiceCommand === 'repeat') {
      handleRepeat();
    } else if (lastVoiceCommand === 'next') {
      handleNext();
    } else if (lastVoiceCommand === 'prev') {
      handlePrev();
    } else if (lastVoiceCommand === 'stop') {
      setShowExitConfirm(true);
    }

    if (clearVoiceCommand) {
      clearVoiceCommand();
    }
  }, [lastVoiceCommand]);

  const handleRepeat = () => {
    if (!currentStep) return;
    speak(currentStep.instruction, language);
  };

  const handleNext = () => {
    if (currentStepIndex + 1 < totalSteps) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      onFinished();
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const overallProgressPercent = Math.round(((currentStepIndex + 1) / totalSteps) * 100);

  return (
    <div className="fixed inset-0 z-50 bg-cream-100 flex flex-col justify-between overflow-y-auto max-w-md mx-auto sm:my-auto sm:h-[95vh] sm:rounded-[36px] sm:shadow-2xl border border-forest/15 select-none">
      {/* Immersive Top Bar */}
      <header className="sticky top-0 z-40 bg-cream-50/95 backdrop-blur-md border-b border-forest/10 px-4 py-2.5">
        <div className="flex items-center justify-between">
          {/* Exit Cooking Button */}
          <button
            onClick={() => setShowExitConfirm(true)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-cream-200 text-ink-muted text-xs font-bold active:scale-95 hover:text-ink"
          >
            <X className="w-3.5 h-3.5" />
            <span>Exit</span>
          </button>

          {/* Active Status Badge */}
          <div className="text-center">
            <span className="text-[10px] font-extrabold text-saffron uppercase tracking-widest block leading-none">
              COOKING MODE
            </span>
            <span className="text-xs font-bold text-forest truncate max-w-[170px] block leading-snug">
              {recipe.name}
            </span>
          </div>

          {/* Audio & Mic Quick Controls */}
          <div className="flex items-center gap-1">
            <button
              onClick={onToggleSpeechRecognition}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                isListening
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'bg-cream-200 text-ink-muted hover:text-ink'
              }`}
              title={isListening ? 'Voice assistant active' : 'Turn on voice'}
            >
              {isListening ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={onToggleMute}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                isMuted
                  ? 'bg-cream-200 text-ink-subtle'
                  : 'bg-saffron/15 text-saffron-dark'
              }`}
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Overall Step Progress Bar */}
        <div className="w-full bg-cream-200 h-1.5 mt-2 rounded-full overflow-hidden">
          <div
            className="bg-forest h-full transition-all duration-400 rounded-full"
            style={{ width: `${overallProgressPercent}%` }}
          />
        </div>
      </header>

      {/* Main Hero Cooking Space */}
      <main className="flex-1 px-4 py-3 flex flex-col justify-between space-y-3">
        {/* Step Indicator & Large Readable Instruction */}
        <div className="space-y-2">
          {/* Spoken voice status banner if unavailable on device */}
          {!isVoiceAvailable && (
            <div className="bg-amber-50 text-amber-900 border border-amber-200/80 rounded-xl px-2.5 py-1 text-[10px] flex items-center gap-1.5 font-medium">
              <AlertCircle className="w-3 h-3 text-amber-600 shrink-0" />
              <span>Offline voice not installed for {language.toUpperCase()} on this device. Visual guidance & timers fully active.</span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="px-3 py-0.5 rounded-full bg-forest text-white text-[11px] font-extrabold uppercase shadow-xs">
              STEP {currentStepIndex + 1} OF {totalSteps}
            </span>

            {currentStep?.heatLevel && (
              <span className="text-[11px] font-bold text-saffron-dark capitalize flex items-center gap-1">
                <Flame className="w-3 h-3 text-saffron" />
                <span>{currentStep.heatLevel} Heat</span>
              </span>
            )}
          </div>

          {/* LARGE High-Contrast Kitchen Counter Instruction Text */}
          <div className="bg-surface rounded-app p-4 shadow-mobile-card border border-forest/10 space-y-2">
            <p className="text-base sm:text-lg font-extrabold text-ink leading-snug tracking-tight">
              {currentStep?.instruction}
            </p>

            {/* Ingredients needed for this step */}
            {currentStep?.ingredientsUsed && currentStep.ingredientsUsed.length > 0 && (
              <div className="pt-2 border-t border-forest/10 flex flex-wrap items-center gap-1 text-[11px]">
                <span className="font-bold text-ink-muted">Add:</span>
                {currentStep.ingredientsUsed.map((ing, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-full bg-forest-surface text-forest-dark font-bold"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            )}

            {/* Chef Tip */}
            {currentStep?.tips && (
              <p className="text-[11px] text-amber-900 bg-amber-50 p-2 rounded-xl border border-amber-200 leading-tight">
                💡 <span className="font-bold">Tip: </span>
                {currentStep.tips}
              </p>
            )}
          </div>
        </div>

        {/* Hero Feature: Animated Cooking Pot / Bowl */}
        <div className="py-1">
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
        </div>

        {/* Next Step Preview Bar */}
        {nextStep && (
          <div className="p-2.5 bg-cream-200/80 rounded-2xl border border-forest/10 flex items-center justify-between text-xs">
            <div className="truncate mr-2">
              <span className="text-[10px] font-extrabold text-ink-subtle uppercase block">
                Up next (Step {currentStepIndex + 2}):
              </span>
              <span className="text-[11px] font-semibold text-ink truncate block">
                {nextStep.instruction}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-forest shrink-0" />
          </div>
        )}
      </main>

      {/* Hero Bottom Kitchen Touch Controls (High Ergonomics for Messy Kitchen Hands) */}
      <footer className="p-3 bg-surface border-t border-forest/10 space-y-2">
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
            title="Previous step"
          >
            <SkipBack className="w-5 h-5" />
          </button>

          {/* Repeat Voice Instruction */}
          <button
            onClick={handleRepeat}
            className="w-12 h-12 rounded-full border border-forest/15 text-forest hover:bg-cream-100 flex items-center justify-center active:scale-90 transition-all"
            title="Repeat voice instruction"
          >
            <Volume2 className="w-5 h-5 text-saffron" />
          </button>

          {/* Primary Timer Control: Pause / Resume or Restart */}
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
              className="flex-1 h-12 rounded-full bg-forest text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"
            >
              {timer.isRunning && !timer.isPaused ? (
                <>
                  <Pause className="w-4 h-4 fill-white text-white" />
                  <span>Pause Timer</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white text-white" />
                  <span>Resume Timer</span>
                </>
              )}
            </button>
          ) : (
            <button
              onClick={timer.restartStep}
              className="flex-1 h-12 rounded-full bg-cream-200 text-forest font-extrabold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Restart Step</span>
            </button>
          )}

          {/* Next / Finish Step CTA */}
          <button
            onClick={handleNext}
            className="flex-1 h-12 rounded-full bg-gradient-to-r from-saffron to-saffron-dark text-white font-extrabold text-xs flex items-center justify-center gap-1 shadow-mobile-cta active:scale-95 transition-all"
          >
            <span>{currentStepIndex + 1 === totalSteps ? 'Done' : 'Next'}</span>
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Hands-Free Voice Prompt */}
        <p className="text-[10px] text-center text-ink-subtle">
          🎙️ Hands-free commands: Say <span className="font-bold text-ink">"Next"</span>, <span className="font-bold text-ink">"Pause"</span>, or <span className="font-bold text-ink">"Repeat"</span>
        </p>
      </footer>

      {/* Safety Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-60 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface rounded-app p-5 max-w-xs w-full text-center space-y-3 shadow-2xl border border-forest/15">
            <div className="w-10 h-10 mx-auto rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-ink">Exit Cooking Mode?</h4>
              <p className="text-xs text-ink-muted mt-1">
                Your current step timer will stop. You can resume anytime from the recipe.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => setShowExitConfirm(false)}
                className="py-2.5 rounded-full border border-forest/20 text-xs font-bold text-ink hover:bg-cream-100"
              >
                Keep Cooking
              </button>
              <button
                onClick={() => {
                  setShowExitConfirm(false);
                  onExit();
                }}
                className="py-2.5 rounded-full bg-rose-600 text-white text-xs font-bold shadow-sm"
              >
                Yes, Exit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
