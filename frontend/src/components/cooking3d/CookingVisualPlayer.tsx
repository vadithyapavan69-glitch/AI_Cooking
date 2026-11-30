import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCw,
  ChevronRight,
  ChevronLeft,
  Maximize2,
  Minimize2,
  Film,
  Box,
  Sparkles,
  Info,
  Flame,
  ChefHat
} from 'lucide-react';
import { CookingStep, CookingSubStep, Recipe } from '../../types/recipe.js';
import { useLanguage } from '../../i18n/LanguageContext.js';
import {
  VisualActionId,
  resolveStepSubSteps,
  getActionTitle,
  getActionDescription
} from '../../services/cookingVisualResolver.js';
import {
  getVerifiedRecipeVideo,
  getStepVideoEmbedUrl,
  RecipeVideoEntry
} from '../../services/recipeVideoRegistry.js';
import { CookingVisualCanvas } from './CookingVisualCanvas.js';
import { CookingVisualFallback } from './CookingVisualFallback.js';

interface CookingVisualPlayerProps {
  recipe: Recipe;
  currentStepIndex: number;
  step: CookingStep;
  totalSteps: number;
  className?: string;
  onSubStepChange?: (subStep: CookingSubStep, subStepIdx: number) => void;
}

export const CookingVisualPlayer: React.FC<CookingVisualPlayerProps> = ({
  recipe,
  currentStepIndex,
  step,
  totalSteps,
  className = '',
  onSubStepChange
}) => {
  const { language, t } = useLanguage();

  // Active sub-step index within current step
  const [activeSubStepIdx, setActiveSubStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [replayTrigger, setReplayTrigger] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [hasWebGlError, setHasWebGlError] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'3d' | 'video'>('3d');

  const playerContainerRef = useRef<HTMLDivElement>(null);

  // Resolve sub-steps for current step with full recipe context
  const subSteps = useMemo(() => {
    return resolveStepSubSteps(step, currentStepIndex, totalSteps, language, recipe);
  }, [step, currentStepIndex, totalSteps, language, recipe]);

  // Reset to sub-step 0 when step index changes
  useEffect(() => {
    setActiveSubStepIdx(0);
    setReplayTrigger((prev) => prev + 1);
    setIsPlaying(true);
  }, [currentStepIndex, recipe.id]);

  // Current active sub-step
  const currentSubStep = subSteps[activeSubStepIdx] || subSteps[0];
  const totalSubSteps = subSteps.length;

  // Active action ID
  const activeActionId =
    (currentSubStep?.visualAction as VisualActionId) ||
    (step.visualAction as VisualActionId) ||
    'cook_general';

  // Sub-step title & description localized
  const actionTitle = useMemo(() => {
    if (language === 'te' && currentSubStep?.titleTe) return currentSubStep.titleTe;
    if (language === 'hi' && currentSubStep?.titleHi) return currentSubStep.titleHi;
    if (currentSubStep?.title) return currentSubStep.title;
    return getActionTitle(activeActionId, language);
  }, [currentSubStep, activeActionId, language]);

  const actionDescription = useMemo(() => {
    if (language === 'te' && currentSubStep?.visualDescriptionTe) return currentSubStep.visualDescriptionTe;
    if (language === 'hi' && currentSubStep?.visualDescriptionHi) return currentSubStep.visualDescriptionHi;
    if (currentSubStep?.visualDescription) return currentSubStep.visualDescription;
    return getActionDescription(activeActionId, language);
  }, [currentSubStep, activeActionId, language]);

  // Legitimate chef-verified culinary video entry (strictly NO stock footage or generic clips)
  const videoEntry: RecipeVideoEntry | null = useMemo(() => {
    return getVerifiedRecipeVideo(recipe);
  }, [recipe]);

  // Step-specific verified embed URL (seeks to current cooking step's preparation)
  const verifiedVideoEmbedUrl = useMemo(() => {
    if (currentSubStep?.videoUrl) return currentSubStep.videoUrl;
    if (step.videoUrl) return step.videoUrl;
    if (videoEntry) {
      return getStepVideoEmbedUrl(videoEntry, currentStepIndex + 1, true);
    }
    return null;
  }, [currentSubStep, step, videoEntry, currentStepIndex]);

  const hasVerifiedVideo = Boolean(verifiedVideoEmbedUrl);

  // Automatically switch to 3D if video is not available
  useEffect(() => {
    if (!hasVerifiedVideo && viewMode === 'video') {
      setViewMode('3d');
    }
  }, [hasVerifiedVideo, viewMode]);

  const handleNextSubStep = () => {
    if (activeSubStepIdx + 1 < totalSubSteps) {
      const nextIdx = activeSubStepIdx + 1;
      setActiveSubStepIdx(nextIdx);
      setReplayTrigger((prev) => prev + 1);
      if (onSubStepChange) onSubStepChange(subSteps[nextIdx], nextIdx);
    }
  };

  const handlePrevSubStep = () => {
    if (activeSubStepIdx > 0) {
      const prevIdx = activeSubStepIdx - 1;
      setActiveSubStepIdx(prevIdx);
      setReplayTrigger((prev) => prev + 1);
      if (onSubStepChange) onSubStepChange(subSteps[prevIdx], prevIdx);
    }
  };

  const handleReplay = () => {
    setReplayTrigger((prev) => prev + 1);
    setIsPlaying(true);
  };

  const toggleFullscreen = () => {
    if (!playerContainerRef.current) return;
    if (!document.fullscreenElement) {
      playerContainerRef.current.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Ingredients used in this step
  const stepIngredients = step.ingredientsUsed || [];

  return (
    <section
      ref={playerContainerRef}
      id="cooking-visual-player-section"
      aria-label="AI MANTRA 3D Cooking Studio"
      className={`rounded-3xl overflow-hidden border border-forest/15 bg-cream-50/95 shadow-lg transition-all flex flex-col ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none bg-black' : ''
      } ${className}`}
    >
      {/* 1. Premium Studio Header Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-cream-100 via-white to-cream-100 border-b border-forest/10">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-forest text-saffron flex items-center justify-center shrink-0 shadow-xs">
            <ChefHat className="w-4 h-4 text-saffron" />
          </div>
          <div className="truncate">
            <div className="flex items-center gap-1.5">
              <h2 className="font-black text-xs sm:text-sm text-ink tracking-tight truncate">
                AI MANTRA 3D Cooking Studio
              </h2>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 shrink-0">
                Studio 3D
              </span>
            </div>
            <p className="text-[10px] font-bold text-forest truncate hidden sm:block">
              {recipe.name} • {t('cookingVisualTitle')}
            </p>
          </div>
        </div>

        {/* Step & Action Badge with Quick Fullscreen / Video controls */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="px-2.5 py-1 rounded-full bg-cream-200/90 border border-forest/15 text-[11px] font-extrabold text-forest shadow-xs">
            <span>
              {language === 'te'
                ? `దశ ${currentStepIndex + 1}/${totalSteps}`
                : language === 'hi'
                ? `चरण ${currentStepIndex + 1}/${totalSteps}`
                : `Step ${currentStepIndex + 1}/${totalSteps}`}
            </span>
            {totalSubSteps > 1 && (
              <span className="text-saffron-dark ml-1 font-black">
                • {language === 'te' ? 'యాక్షన్' : language === 'hi' ? 'क्रिया' : 'Action'} {activeSubStepIdx + 1}/{totalSubSteps}
              </span>
            )}
          </div>

          {/* Toggle between 3D Animation and Video if available */}
          {hasVerifiedVideo && (
            <div className="flex items-center bg-cream-200 p-0.5 rounded-lg border border-forest/10 text-[10px] font-bold">
              <button
                onClick={() => setViewMode('3d')}
                className={`px-2 py-0.5 rounded-md transition-all flex items-center gap-1 ${
                  viewMode === '3d'
                    ? 'bg-forest text-white shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
                title={t('switch3D')}
              >
                <Box className="w-3 h-3" />
                <span className="hidden sm:inline">3D</span>
              </button>
              <button
                onClick={() => setViewMode('video')}
                className={`px-2 py-0.5 rounded-md transition-all flex items-center gap-1 ${
                  viewMode === 'video'
                    ? 'bg-forest text-white shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
                title={t('switchVideo')}
              >
                <Film className="w-3 h-3 text-saffron" />
                <span className="hidden sm:inline">Video</span>
              </button>
            </div>
          )}

          {/* Fullscreen Button */}
          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-xl text-ink-muted hover:text-forest hover:bg-cream-200 transition-all active:scale-95"
            title={isFullscreen ? t('exitFullscreen') : t('fullscreen')}
            aria-label={isFullscreen ? t('exitFullscreen') : t('fullscreen')}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* 2. Main Large Immersive 3D Viewport */}
      <div className="relative aspect-video w-full bg-[#fcfbf9] overflow-hidden select-none">
        {viewMode === 'video' && verifiedVideoEmbedUrl ? (
          <div className="w-full h-full bg-black relative">
            {verifiedVideoEmbedUrl.includes('youtube') || verifiedVideoEmbedUrl.includes('youtu.be') ? (
              <iframe
                key={`video-step-${currentStepIndex}`}
                src={verifiedVideoEmbedUrl}
                title={`${recipe.name} Cooking Step ${currentStepIndex + 1}`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <video
                src={verifiedVideoEmbedUrl}
                poster={recipe.videoPoster || recipe.imageUrl}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            )}
          </div>
        ) : hasWebGlError ? (
          <CookingVisualFallback
            actionId={activeActionId}
            language={language}
            recipeImageUrl={recipe.imageUrl}
            recipeName={recipe.name}
          />
        ) : (
          <div className="w-full h-full relative group">
            <CookingVisualCanvas
              actionId={activeActionId}
              isPlaying={isPlaying}
              replayTrigger={replayTrigger}
              onError={() => setHasWebGlError(true)}
              recipe={recipe}
              step={step}
              subStep={currentSubStep}
              ingredients={step.ingredientsUsed}
              className="w-full h-full"
            />

            {/* Floating Action Badge Overlay */}
            <div className="absolute top-3 left-3 pointer-events-none transition-opacity duration-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md shadow-sm border border-forest/15 text-xs font-black text-forest">
                <Sparkles className="w-3.5 h-3.5 text-saffron fill-saffron" />
                <span>{actionTitle}</span>
              </span>
            </div>

            {/* Heat level badge overlay if timed or has heat */}
            {step.heatLevel && (
              <div className="absolute top-3 right-3 pointer-events-none">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50/95 backdrop-blur-md shadow-xs border border-amber-300 text-[11px] font-black text-amber-900 capitalize">
                  <Flame className="w-3 h-3 text-amber-600 fill-amber-600" />
                  <span>{step.heatLevel} Heat</span>
                </span>
              </div>
            )}

            {/* Interactive orbit & zoom controls hint */}
            <div className="absolute bottom-2.5 right-3 pointer-events-none opacity-70 group-hover:opacity-100 transition-opacity">
              <span className="text-[10px] font-bold text-ink-muted bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full border border-forest/15 shadow-xs">
                ✋ Drag to orbit • Scroll to zoom
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 3. Small Ingredient Info Panel for this step */}
      {stepIngredients.length > 0 && (
        <div className="px-4 py-2 bg-cream-100/80 border-t border-forest/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-black uppercase text-ink-muted tracking-wider shrink-0 flex items-center gap-1">
            <span>🥗</span>
            <span>{t('ingredientsUsedThisStep')}:</span>
          </span>
          <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
            {stepIngredients.map((ing, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-full bg-white border border-forest/15 text-xs font-bold text-forest shadow-2xs"
              >
                {ing}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 4. Clear Cooking Instruction Banner at Bottom */}
      <div className="px-4 py-3 bg-white border-t border-forest/10 flex items-start gap-3">
        <div className="w-6 h-6 rounded-full bg-saffron/20 text-saffron-dark flex items-center justify-center shrink-0 mt-0.5">
          <Info className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-black uppercase text-forest tracking-wider mb-0.5">
            {actionTitle}
          </h4>
          <p className="text-xs sm:text-sm font-extrabold text-ink leading-snug">
            {actionDescription}
          </p>
        </div>
      </div>

      {/* 5. Kitchen Studio Playback Controls Bar */}
      <div className="px-4 py-2.5 bg-gradient-to-r from-cream-100 via-cream-50 to-cream-100 border-t border-forest/10 flex items-center justify-between gap-2 flex-wrap">
        {/* Left: Play / Pause & Replay */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying((prev) => !prev)}
            className="h-8 px-3.5 rounded-full bg-forest text-white hover:bg-forest-dark font-black text-xs flex items-center gap-1.5 shadow-xs active:scale-95 transition-all"
            title={isPlaying ? t('pauseVisual') : t('playVisual')}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-white text-white" />
                <span>{t('pauseVisual')}</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-white text-white" />
                <span>{t('playVisual')}</span>
              </>
            )}
          </button>

          <button
            onClick={handleReplay}
            className="h-8 px-3.5 rounded-full bg-cream-200 text-forest hover:bg-cream-300 font-extrabold text-xs flex items-center gap-1.5 border border-forest/15 active:scale-95 transition-all shadow-2xs"
            title={t('replayVisual')}
          >
            <RotateCw className="w-3.5 h-3.5 text-saffron" />
            <span>{t('replayVisual')}</span>
          </button>
        </div>

        {/* Center / Right: Step & Sub-Step Navigation */}
        {totalSubSteps > 1 && (
          <div className="flex items-center gap-1.5 bg-cream-200/90 p-1 rounded-full border border-forest/15 text-xs shadow-2xs">
            <button
              onClick={handlePrevSubStep}
              disabled={activeSubStepIdx === 0}
              className="w-7 h-7 rounded-full bg-white text-forest flex items-center justify-center disabled:opacity-40 shadow-xs hover:bg-cream-50 active:scale-90 transition-all"
              title={t('prevSubStep')}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Sub-step indicator dots */}
            <div className="flex items-center gap-1 px-2">
              {subSteps.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveSubStepIdx(idx);
                    setReplayTrigger((prev) => prev + 1);
                    if (onSubStepChange) onSubStepChange(subSteps[idx], idx);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeSubStepIdx
                      ? 'w-6 bg-forest'
                      : 'w-2 bg-forest/25 hover:bg-forest/50'
                  }`}
                  title={`${t('subStepLabel')} ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNextSubStep}
              disabled={activeSubStepIdx + 1 >= totalSubSteps}
              className="w-7 h-7 rounded-full bg-white text-forest flex items-center justify-center disabled:opacity-40 shadow-xs hover:bg-cream-50 active:scale-90 transition-all"
              title={t('nextSubStep')}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Technical Notice Badge */}
        <span className="text-[10px] text-ink-subtle font-medium ml-auto hidden md:inline">
          {t('procedural3DNotice')}
        </span>
      </div>
    </section>
  );
};
