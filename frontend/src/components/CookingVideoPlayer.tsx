import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Film,
  Box,
  ShieldCheck,
  AlertCircle,
  ChefHat,
  Sparkles,
  Clock,
  RefreshCw
} from 'lucide-react';
import { Recipe } from '../types/recipe.js';
import { useLanguage } from '../i18n/LanguageContext.js';
import { CookingVisualCanvas } from './cooking3d/CookingVisualCanvas.js';
import { detectVisualAction, VisualActionId } from '../services/cookingVisualResolver.js';
import {
  getVerifiedRecipeVideo,
  getStepVideoEmbedUrl,
  RecipeVideoEntry
} from '../services/recipeVideoRegistry.js';

interface CookingVideoPlayerProps {
  recipe: Recipe;
  className?: string;
  initialStepIndex?: number;
}

export const CookingVideoPlayer: React.FC<CookingVideoPlayerProps> = ({
  recipe,
  className = '',
  initialStepIndex = 0
}) => {
  const { language, t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  // Match legitimate verified culinary preparation video (strictly NO stock footage or generic clips)
  const videoEntry: RecipeVideoEntry | null = useMemo(() => {
    return getVerifiedRecipeVideo(recipe);
  }, [recipe]);

  const hasVideo = Boolean(videoEntry);

  // Player state
  const [activeMode, setActiveMode] = useState<'video' | '3d'>(hasVideo ? 'video' : '3d');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const [selectedStepNumber, setSelectedStepNumber] = useState<number | null>(null);
  const [replayTrigger, setReplayTrigger] = useState<number>(0);
  const [videoKey, setVideoKey] = useState<number>(0);

  // Sync mode if recipe changes
  useEffect(() => {
    if (!videoEntry) {
      setActiveMode('3d');
      setIsPlaying(false);
    } else {
      setActiveMode('video');
      setIsPlaying(false);
      setSelectedStepNumber(null);
      setHasError(false);
    }
  }, [recipe.id, videoEntry]);

  // Handle fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  // Replay handler
  const handleReplay = () => {
    setVideoKey((prev) => prev + 1);
    setReplayTrigger((prev) => prev + 1);
    setIsPlaying(true);
    setIsLoading(true);
  };

  // Step seek handler
  const handleSeekToStep = (stepNum: number) => {
    setSelectedStepNumber(stepNum);
    setActiveMode('video');
    setIsPlaying(true);
    setIsLoading(true);
    setVideoKey((prev) => prev + 1);
  };

  // Signature 3D visual action for this recipe
  const signatureActionId: VisualActionId = useMemo(() => {
    const firstStep = recipe.steps?.[0];
    return detectVisualAction(
      firstStep?.instruction || recipe.description || recipe.name,
      firstStep?.actionType,
      recipe
    );
  }, [recipe]);

  // Compute active embed URL
  const embedUrl = useMemo(() => {
    if (!videoEntry) return '';
    if (selectedStepNumber !== null && videoEntry.stepTimestamps?.[selectedStepNumber]) {
      const base = getStepVideoEmbedUrl(videoEntry, selectedStepNumber, true);
      return `${base}${isMuted ? '&mute=1' : '&mute=0'}`;
    }
    const autoPlayParam = isPlaying ? 'autoplay=1' : 'autoplay=0';
    const muteParam = isMuted ? '&mute=1' : '&mute=0';
    return `https://www.youtube-nocookie.com/embed/${videoEntry.videoId}?${autoPlayParam}&enablejsapi=1&rel=0&modestbranding=1${muteParam}`;
  }, [videoEntry, selectedStepNumber, isPlaying, isMuted, videoKey]);

  // Thumbnail poster URL
  const posterUrl = useMemo(() => {
    if (videoEntry?.videoId) {
      return `https://i.ytimg.com/vi/${videoEntry.videoId}/hqdefault.jpg`;
    }
    return recipe.videoPoster || recipe.imageUrl || '';
  }, [videoEntry, recipe]);

  // Format seconds to mm:ss
  const formatSeconds = (sec: number): string => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <section
      ref={containerRef}
      id="recipe-cooking-video-section"
      aria-label="Recipe Cooking Video and 3D Studio"
      className={`rounded-2xl overflow-hidden border border-forest/15 bg-cream-50/90 shadow-md transition-all ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none bg-black flex flex-col' : ''
      } ${className}`}
    >
      {/* 1. Header Bar with Mode Switcher */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-gradient-to-r from-cream-100 via-cream-50 to-cream-100 border-b border-forest/10">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-6 h-6 rounded-lg bg-forest text-saffron flex items-center justify-center shrink-0 shadow-xs">
            {activeMode === 'video' ? <Film className="w-3.5 h-3.5" /> : <Box className="w-3.5 h-3.5" />}
          </span>
          <div className="truncate">
            <h3 className="font-black text-xs sm:text-sm text-ink tracking-tight flex items-center gap-1.5 truncate">
              <span>{t('cookingVideoTitle')}</span>
              {hasVideo && (
                <span className="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                  Chef-Verified HD
                </span>
              )}
            </h3>
            {videoEntry && (
              <p className="text-[10px] font-bold text-forest truncate hidden sm:block">
                {videoEntry.chef} • {videoEntry.channel}
              </p>
            )}
          </div>
        </div>

        {/* Mode Switcher Buttons */}
        <div className="flex items-center gap-1 bg-white/90 p-0.5 rounded-lg border border-forest/15 shadow-2xs shrink-0">
          <button
            type="button"
            onClick={() => {
              if (hasVideo) {
                setActiveMode('video');
                setHasError(false);
              }
            }}
            disabled={!hasVideo}
            className={`px-2.5 py-1 rounded-md text-[11px] font-black transition-all flex items-center gap-1 cursor-pointer ${
              activeMode === 'video' && hasVideo
                ? 'bg-forest text-saffron shadow-xs'
                : !hasVideo
                ? 'opacity-40 cursor-not-allowed text-ink-muted'
                : 'text-ink-muted hover:text-forest'
            }`}
            title={hasVideo ? 'Watch Verified Masterclass' : 'Video currently unavailable'}
          >
            <Film className="w-3 h-3" />
            <span>Video</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMode('3d')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-black transition-all flex items-center gap-1 cursor-pointer ${
              activeMode === '3d' || !hasVideo
                ? 'bg-forest text-saffron shadow-xs'
                : 'text-ink-muted hover:text-forest'
            }`}
            title="Interactive 3D Studio Simulation"
          >
            <Box className="w-3 h-3 text-saffron" />
            <span>3D Studio</span>
          </button>
        </div>
      </div>

      {/* 2. Main Player Viewport (16:9 Aspect Ratio) */}
      <div className="relative aspect-video w-full bg-black overflow-hidden select-none flex-1">
        {/* VIEW 1: 3D Studio Mode */}
        {activeMode === '3d' ? (
          <div className="w-full h-full relative">
            <CookingVisualCanvas
              actionId={signatureActionId}
              isPlaying={true}
              replayTrigger={replayTrigger}
              recipe={recipe}
              step={recipe.steps?.[0]}
              className="w-full h-full"
            />
            <div className="absolute bottom-2.5 right-3 pointer-events-none">
              <span className="text-[10px] font-bold text-ink-muted bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full border border-forest/15 shadow-xs">
                🖱️ Drag to rotate 3D kitchen studio
              </span>
            </div>
          </div>
        ) : !hasVideo ? (
          /* VIEW 2: Clean "Preparation Video Unavailable" Fallback */
          <div className="w-full h-full bg-gradient-to-b from-stone-900 to-black text-white flex flex-col items-center justify-center p-6 text-center">
            <div className="w-14 h-14 rounded-full bg-saffron/20 border border-saffron/40 flex items-center justify-center mb-3">
              <ChefHat className="w-7 h-7 text-saffron" />
            </div>
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-black uppercase tracking-wider mb-2 border border-amber-500/30">
              <Sparkles className="w-3 h-3" />
              <span>Authentic Video Pending</span>
            </div>
            <h4 className="text-base sm:text-lg font-black text-cream-100 max-w-md">
              Preparation Video Unavailable
            </h4>
            <p className="text-xs text-cream-300/80 max-w-md mt-1 mb-4 leading-relaxed">
              We exclusively feature 100% chef-verified kitchen preparation tutorials. Generic stock footage and outdoor videos have been removed to preserve culinary accuracy.
            </p>
            <button
              type="button"
              onClick={() => setActiveMode('3d')}
              className="px-4 py-2 rounded-xl bg-forest hover:bg-forest-dark text-saffron font-black text-xs flex items-center gap-2 border border-saffron/30 shadow-lg active:scale-95 transition-all cursor-pointer"
            >
              <Box className="w-4 h-4" />
              <span>Switch to 3D Studio Demonstration</span>
            </button>
            <p className="text-[10px] text-cream-400/60 mt-3">
              Step-by-step instructions, timers, and voice assistant remain fully active below.
            </p>
          </div>
        ) : hasError ? (
          /* VIEW 3: Playback Error State */
          <div className="w-full h-full bg-black/95 text-white flex flex-col items-center justify-center p-6 text-center">
            <AlertCircle className="w-12 h-12 text-rose-500 mb-3" />
            <h4 className="text-base font-bold text-cream-100 mb-1">
              Video Playback Interrupted
            </h4>
            <p className="text-xs text-cream-300 mb-4 max-w-md">
              Unable to load the culinary tutorial from YouTube. You can retry or switch to the interactive 3D studio demonstration.
            </p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setHasError(false);
                  setIsLoading(true);
                  setVideoKey((prev) => prev + 1);
                }}
                className="px-3.5 py-2 rounded-xl bg-saffron text-forest-dark font-black text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry Video</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveMode('3d')}
                className="px-3.5 py-2 rounded-xl bg-stone-800 text-cream-200 hover:text-white font-bold text-xs flex items-center gap-1.5 border border-stone-700 active:scale-95 transition-all"
              >
                <Box className="w-3.5 h-3.5" />
                <span>Switch to 3D Studio</span>
              </button>
            </div>
          </div>
        ) : isPlaying ? (
          /* VIEW 4: Active Video Playback Mode */
          <div className="w-full h-full relative bg-black">
            {isLoading && (
              <div className="absolute inset-0 z-10 bg-black/80 flex flex-col items-center justify-center text-white pointer-events-none">
                <RefreshCw className="w-8 h-8 text-saffron animate-spin mb-2" />
                <span className="text-xs font-bold text-cream-200">
                  Loading Chef-Verified Tutorial...
                </span>
              </div>
            )}
            <iframe
              key={videoKey}
              src={embedUrl}
              title={`${recipe.name} Cooking Video Tutorial`}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              onLoad={() => setIsLoading(false)}
              onError={() => {
                setIsLoading(false);
                setHasError(true);
              }}
            />
          </div>
        ) : (
          /* VIEW 5: Authentic Video Poster Card with Play Button */
          <div className="relative w-full h-full group bg-stone-900">
            {posterUrl && (
              <img
                src={posterUrl}
                alt={`${recipe.name} Culinary Masterclass Poster`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85"
                loading="lazy"
                onError={(e) => {
                  // Fallback to recipe image if youtube thumb fails
                  if (recipe.imageUrl && (e.target as HTMLImageElement).src !== recipe.imageUrl) {
                    (e.target as HTMLImageElement).src = recipe.imageUrl;
                  }
                }}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30 flex flex-col items-center justify-center p-4 text-center" />

            {/* Video Badges & Title Top Left */}
            <div className="absolute top-3 left-3 text-left max-w-sm pointer-events-none">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-saffron text-forest-dark font-black text-[10px] uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3 h-3 fill-forest-dark" />
                <span>Authentic Food Preparation</span>
              </span>
              <p className="text-white font-black text-xs sm:text-sm drop-shadow-md mt-1 truncate">
                {videoEntry?.title || `${recipe.name} Masterclass`}
              </p>
              <p className="text-[11px] text-cream-200 font-medium drop-shadow-sm">
                by {videoEntry?.chef || 'Master Chef'}
              </p>
            </div>

            {/* Center Play Button */}
            <button
              type="button"
              onClick={() => {
                setIsPlaying(true);
                setIsLoading(true);
              }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 text-white group cursor-pointer focus:outline-none"
              aria-label={`Play authentic cooking video for ${recipe.name}`}
            >
              <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-saffron/95 hover:bg-saffron text-forest-dark flex items-center justify-center shadow-2xl transform group-hover:scale-110 active:scale-95 transition-all ring-4 ring-white/40 backdrop-blur-xs">
                <Play className="w-8 h-8 fill-forest-dark ml-1 text-forest-dark" />
              </div>
              <div className="space-y-0.5 drop-shadow-lg">
                <span className="font-black text-xs sm:text-sm tracking-wide uppercase px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 inline-block text-saffron">
                  {t('watchCookingVideo')}
                </span>
                <p className="text-[11px] text-cream-200 font-medium">
                  Watch Real Chopping, Sautéing & Cooking
                </p>
              </div>
            </button>
          </div>
        )}
      </div>

      {/* 3. Step-Specific Video Jump Bar (If Video Has Step Timestamps) */}
      {hasVideo && videoEntry?.stepTimestamps && activeMode === 'video' && (
        <div className="px-3.5 py-2 bg-cream-100/90 border-t border-forest/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-black uppercase text-forest tracking-wider shrink-0 flex items-center gap-1">
            <Clock className="w-3 h-3 text-saffron" />
            <span>Jump to Step:</span>
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            {Object.entries(videoEntry.stepTimestamps).map(([stepNumStr, sec]) => {
              const stepNum = parseInt(stepNumStr, 10);
              const isSelected = selectedStepNumber === stepNum;
              const stepObj = recipe.steps?.[stepNum - 1];
              const label = stepObj?.instruction
                ? stepObj.instruction.slice(0, 24) + '...'
                : `Step ${stepNum}`;

              return (
                <button
                  key={stepNum}
                  type="button"
                  onClick={() => handleSeekToStep(stepNum)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all flex items-center gap-1 shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-forest text-saffron shadow-xs border border-saffron/40'
                      : 'bg-white text-ink border border-forest/15 hover:border-forest/40 hover:bg-cream-50'
                  }`}
                  title={`Jump to Step ${stepNum} (${formatSeconds(sec)})`}
                >
                  <span className="font-black text-forest-light">#{stepNum}</span>
                  <span className="truncate max-w-[120px]">{label}</span>
                  <span className="text-[9px] font-mono opacity-70">
                    ({formatSeconds(sec)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. Professional Video Controls Bar */}
      <div className="px-3.5 py-2.5 bg-gradient-to-r from-cream-100 via-white to-cream-100 border-t border-forest/10 flex items-center justify-between gap-2 flex-wrap">
        {/* Left: Play/Pause, Replay & Volume */}
        <div className="flex items-center gap-1.5">
          {activeMode === 'video' && hasVideo && (
            <>
              <button
                type="button"
                onClick={() => {
                  if (!isPlaying) {
                    setIsPlaying(true);
                    setIsLoading(true);
                  } else {
                    setIsPlaying(false);
                  }
                }}
                className="h-8 px-3 rounded-full bg-forest text-white hover:bg-forest-dark font-black text-xs flex items-center gap-1.5 shadow-xs active:scale-95 transition-all cursor-pointer"
                title={isPlaying ? 'Pause Video' : 'Play Video'}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-white" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReplay}
                className="h-8 px-2.5 rounded-full bg-cream-200 text-forest hover:bg-cream-300 font-bold text-xs flex items-center gap-1 border border-forest/15 active:scale-95 transition-all cursor-pointer"
                title="Replay Video from Start"
              >
                <RotateCcw className="w-3.5 h-3.5 text-saffron" />
                <span className="hidden sm:inline">Replay</span>
              </button>

              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                className={`h-8 w-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                  isMuted
                    ? 'bg-amber-100 text-amber-800 border-amber-300'
                    : 'bg-cream-200 text-forest border-forest/15 hover:bg-cream-300'
                }`}
                title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                aria-label={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </>
          )}

          {activeMode === '3d' && (
            <button
              type="button"
              onClick={() => setReplayTrigger((prev) => prev + 1)}
              className="h-8 px-3 rounded-full bg-forest text-saffron hover:bg-forest-dark font-black text-xs flex items-center gap-1.5 shadow-xs active:scale-95 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay 3D Scene</span>
            </button>
          )}
        </div>

        {/* Right: Fullscreen & Status */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-ink-muted font-medium hidden sm:inline flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Interactive studio, timers & voice remain active below</span>
          </span>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-1.5 rounded-xl text-ink-muted hover:text-forest hover:bg-cream-200 transition-all active:scale-95 cursor-pointer"
            title={isFullscreen ? 'Exit Full Screen' : 'Full Screen'}
            aria-label={isFullscreen ? 'Exit Full Screen' : 'Full Screen'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </section>
  );
};
