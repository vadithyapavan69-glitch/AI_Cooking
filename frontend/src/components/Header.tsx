import React from 'react';
import { Flame, Volume2, VolumeX, Wifi, WifiOff } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.js';
import { SupportedLanguage } from '../types/recipe.js';

interface HeaderProps {
  isMuted: boolean;
  onToggleMute: () => void;
  isGeminiLive: boolean;
  isOnline: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  isMuted,
  onToggleMute,
  isGeminiLive,
  isOnline
}) => {
  const { language, setLanguage, t, availableLanguages } = useLanguage();

  return (
    <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-forest/10 px-4 sm:px-6 py-2.5 transition-all">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
        {/* Brand Identity */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-forest flex items-center justify-center text-saffron shadow-sm shrink-0">
            <Flame className="w-5 h-5 fill-saffron" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 leading-none">
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-forest">
                {t('brandTitle')}
              </span>
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isGeminiLive ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'
                }`}
                title={isGeminiLive ? 'Gemini 3.8 Flash Active' : 'Demo Mode Active'}
              />
            </div>
            <span className="text-[10px] sm:text-xs text-ink-muted font-semibold block mt-0.5 leading-none">
              {t('brandSubtitle')}
            </span>
          </div>
        </div>

        {/* Action Controls: Network Badge, Language Selector, Voice Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Network indicator */}
          <div
            className={`hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
              isOnline
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-amber-50 text-amber-900 border-amber-300'
            }`}
            title={isOnline ? 'Online with cloud backend' : 'Offline - local recipes ready'}
          >
            {isOnline ? <Wifi className="w-3 h-3 text-emerald-600" /> : <WifiOff className="w-3 h-3 text-amber-700" />}
            <span>{isOnline ? t('online') : t('offline')}</span>
          </div>

          {/* Segmented 3-Language Selector (Works on every screen) */}
          <div
            className="flex items-center bg-cream-200/90 p-0.5 rounded-full border border-forest/15 text-xs font-bold shadow-xs"
            role="group"
            aria-label="Language selection"
          >
            {availableLanguages.map((lang) => {
              const isSelected = language === lang.code;
              return (
                <button
                  key={lang.code}
                  id={`lang-btn-${lang.code}`}
                  onClick={() => setLanguage(lang.code as SupportedLanguage)}
                  className={`px-2.5 py-1 rounded-full text-[11px] sm:text-xs transition-all active:scale-95 ${
                    isSelected
                      ? 'bg-forest text-white shadow-xs font-extrabold'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                  title={`Switch to ${lang.label}`}
                >
                  {lang.nativeName}
                </button>
              );
            })}
          </div>

          {/* Audio Voice Toggle */}
          <button
            id="voice-toggle-btn"
            onClick={onToggleMute}
            aria-label={isMuted ? t('unmuteVoice') : t('muteVoice')}
            title={isMuted ? t('unmuteVoice') : t('muteVoice')}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-95 border ${
              isMuted
                ? 'bg-cream-200/80 border-forest/10 text-ink-subtle hover:text-ink'
                : 'bg-saffron/15 border-saffron/30 text-saffron-dark shadow-xs'
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
