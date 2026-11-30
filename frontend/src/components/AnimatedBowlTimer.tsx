import React from 'react';
import { Flame, Pause, CheckCircle2 } from 'lucide-react';

interface AnimatedBowlTimerProps {
  progressPercent: number; // 0 to 100
  timeRemainingFormatted: string;
  durationSeconds: number;
  isTimed: boolean;
  isRunning: boolean;
  isPaused: boolean;
  isFinished: boolean;
  heatLevel?: string;
}

export const AnimatedBowlTimer: React.FC<AnimatedBowlTimerProps> = ({
  progressPercent,
  timeRemainingFormatted,
  durationSeconds,
  isTimed,
  isRunning,
  isPaused,
  isFinished,
  heatLevel = 'medium'
}) => {
  const clampedPercent = Math.min(100, Math.max(0, progressPercent));

  // Liquid level calculation inside cooking pot:
  // Empty y = 145, full y = 74
  const fillY = 145 - (clampedPercent / 100) * (145 - 74);

  const getHeatGlow = (heat: string) => {
    const h = heat.toLowerCase();
    if (h.includes('high')) return '#EF4444'; // Radiant red
    if (h.includes('low') || h.includes('simmer')) return '#FAB005'; // Amber
    return '#FF6B35'; // Saffron orange
  };

  const glowColor = getHeatGlow(heatLevel);

  return (
    <div className="flex flex-col items-center justify-center relative select-none w-full max-w-xs mx-auto">
      {/* Cooking Vessel with Ambient Kitchen Counter Glow */}
      <div className="relative w-64 h-52 flex items-center justify-center">
        {/* Simmering Base Glow */}
        {isRunning && !isPaused && !isFinished && (
          <div
            className="absolute bottom-6 w-44 h-12 rounded-full blur-xl opacity-50 transition-opacity duration-700 pointer-events-none"
            style={{ backgroundColor: glowColor }}
          />
        )}

        <svg
          viewBox="0 0 240 180"
          className="w-full h-full drop-shadow-md overflow-visible"
          aria-hidden="true"
        >
          <defs>
            {/* Culinary Liquid Filling Gradient */}
            <linearGradient id="foodLiquidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFA94D" />
              <stop offset="40%" stopColor="#FF6B35" />
              <stop offset="100%" stopColor="#C92A2A" />
            </linearGradient>

            {/* Ceramic Pot Body Gradient */}
            <linearGradient id="potCeramicGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#FAF8F5" />
              <stop offset="100%" stopColor="#EADBCC" />
            </linearGradient>

            {/* Brass / Ceramic Pot Rim Gradient */}
            <linearGradient id="rimPotGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#163828" />
              <stop offset="50%" stopColor="#2D6A4F" />
              <stop offset="100%" stopColor="#163828" />
            </linearGradient>

            {/* Interior clipping mask for the pot */}
            <clipPath id="potInteriorMask">
              <path d="M 38 72 C 38 72, 46 150, 120 150 C 194 150, 202 72, 202 72 Z" />
            </clipPath>
          </defs>

          {/* Steam Animations floating above the pot */}
          {isRunning && !isPaused && !isFinished && (
            <g className="text-forest transition-opacity duration-500">
              <path
                d="M 92 56 Q 84 38 94 20"
                fill="none"
                stroke="rgba(255, 107, 53, 0.45)"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-steam-rise"
                style={{ animationDelay: '0s' }}
              />
              <path
                d="M 120 52 Q 130 32 118 12"
                fill="none"
                stroke="rgba(250, 176, 5, 0.55)"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="animate-steam-rise"
                style={{ animationDelay: '0.7s' }}
              />
              <path
                d="M 148 56 Q 156 36 146 18"
                fill="none"
                stroke="rgba(255, 107, 53, 0.45)"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-steam-rise"
                style={{ animationDelay: '1.4s' }}
              />
            </g>
          )}

          {/* Pot Side Handles */}
          <path
            d="M 28 85 C 10 85, 10 115, 28 115"
            fill="none"
            stroke="#163828"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M 212 85 C 230 85, 230 115, 212 115"
            fill="none"
            stroke="#163828"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Pot Foot / Base */}
          <path
            d="M 85 148 L 78 158 Q 120 164 162 158 L 155 148 Z"
            fill="#C9BBAA"
            stroke="#163828"
            strokeWidth="1.5"
          />

          {/* Ceramic Pot Body */}
          <path
            d="M 32 70 C 32 70, 44 154, 120 154 C 196 154, 208 70, 208 70 Z"
            fill="url(#potCeramicGrad)"
            stroke="#163828"
            strokeWidth="2.5"
          />

          {/* Smooth Liquid Food Filling (Clipped to Pot Interior) */}
          <g clipPath="url(#potInteriorMask)">
            {/* Liquid Mass */}
            <rect
              x="20"
              y={fillY}
              width="200"
              height="150"
              fill="url(#foodLiquidGrad)"
              className="transition-all duration-300 ease-linear"
            />

            {/* Liquid Surface Wave */}
            <path
              d={`M 20 ${fillY} Q 70 ${fillY - 4} 120 ${fillY} T 220 ${fillY} L 220 160 L 20 160 Z`}
              fill="url(#foodLiquidGrad)"
              opacity="0.95"
            />

            {/* Simmer Bubbles */}
            {isRunning && !isPaused && !isFinished && (
              <g fill="#FFFFFF" opacity="0.7">
                <circle cx="85" cy={fillY + 18} r="3" className="animate-ping" style={{ animationDuration: '1.8s' }} />
                <circle cx="120" cy={fillY + 14} r="2.5" className="animate-ping" style={{ animationDuration: '1.3s' }} />
                <circle cx="155" cy={fillY + 22} r="2" className="animate-ping" style={{ animationDuration: '2s' }} />
              </g>
            )}
          </g>

          {/* Pot Upper Rim Lip */}
          <ellipse
            cx="120"
            cy="70"
            rx="88"
            ry="13"
            fill="none"
            stroke="url(#rimPotGrad)"
            strokeWidth="4"
          />
          <ellipse
            cx="120"
            cy="70"
            rx="86"
            ry="11"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1"
            opacity="0.5"
          />

          {/* Central Pot Display Overlay */}
          <foreignObject x="60" y="85" width="120" height="58">
            <div className="w-full h-full flex flex-col items-center justify-center text-center">
              {isFinished ? (
                <div className="flex items-center gap-1 bg-white/95 px-2.5 py-1 rounded-full text-emerald-800 font-extrabold text-[11px] shadow-sm animate-bounce">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>STEP READY</span>
                </div>
              ) : isTimed ? (
                <>
                  <span className="font-extrabold text-2xl tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]">
                    {timeRemainingFormatted}
                  </span>
                  <span className="text-[10px] font-bold text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                    {Math.round(clampedPercent)}% step done
                  </span>
                </>
              ) : (
                <div className="bg-white/95 px-3 py-1 rounded-full text-forest font-extrabold text-[11px] shadow-sm">
                  Manual Step
                </div>
              )}
            </div>
          </foreignObject>
        </svg>

        {/* Paused Badge Overlay */}
        {isPaused && (
          <div className="absolute inset-0 bg-black/30 backdrop-blur-xs rounded-3xl flex items-center justify-center">
            <div className="bg-white px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 text-forest font-extrabold text-xs">
              <Pause className="w-3.5 h-3.5 text-saffron fill-saffron" />
              <span>TIMER PAUSED</span>
            </div>
          </div>
        )}
      </div>

      {/* Heat & Duration Status Pill */}
      <div className="flex items-center justify-between w-full max-w-[220px] px-3 py-1 bg-cream-100 rounded-full border border-forest/10 text-[11px] font-bold text-ink-muted mt-1">
        <span className="flex items-center gap-1">
          <Flame className="w-3.5 h-3.5 text-saffron" />
          <span className="capitalize text-ink">{heatLevel || 'Medium'}</span>
        </span>
        <span className="text-forest">
          {durationSeconds > 0 ? `${durationSeconds}s duration` : 'Manual'}
        </span>
      </div>

      <p className="text-[10px] text-ink-subtle text-center mt-1">
        *Timer indicates step duration only. Confirm food doneness.
      </p>
    </div>
  );
};
