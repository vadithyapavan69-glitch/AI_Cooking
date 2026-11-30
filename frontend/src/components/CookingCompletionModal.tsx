import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Flame, CheckCircle, RotateCcw } from 'lucide-react';
import { Recipe, SupportedLanguage } from '../types/recipe.js';
import { RecipeImage } from './RecipeImage.js';
import { getLocalizedRecipeName } from '../services/centralTranslationService.js';

interface CookingCompletionModalProps {
  recipe: Recipe | null;
  isOpen: boolean;
  onClose: () => void;
  language: SupportedLanguage;
  speak: (text: string, language?: SupportedLanguage) => void;
}

export const CookingCompletionModal: React.FC<CookingCompletionModalProps> = ({
  recipe,
  isOpen,
  onClose,
  language,
  speak
}) => {
  if (!isOpen || !recipe) return null;

  useEffect(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#FF6B35', '#163828', '#FAB005', '#2D6A4F']
      });
    } catch (_) {}

    const spokenRecipeName = getLocalizedRecipeName(recipe, language);

    const congratulatoryMessages = {
      en: `Congratulations Chef! Your ${spokenRecipeName} is ready to serve. Enjoy your delicious meal!`,
      te: `అభినందనలు! మీ ${spokenRecipeName} సిద్ధంగా ఉంది. రుచికరమైన భోజనాన్ని ఆస్వాదించండి!`,
      hi: `बधाई हो शेफ! आपकी ${spokenRecipeName} तैयार है। स्वादिष्ट भोजन का आनंद लें!`
    };

    speak(congratulatoryMessages[language] || congratulatoryMessages.en, language);
  }, []);

  const t = {
    en: {
      headline: 'Bon Appétit, Chef! 🎉',
      sub: 'Your dish is hot, aromatic, and ready to enjoy.',
      btn: 'Cook Another Dish'
    },
    te: {
      headline: 'వంట విజయవంతంగా పూర్తయింది! 🎉',
      sub: 'మీ రుచికరమైన వంటకం సిద్ధంగా ఉంది.',
      btn: 'మరో వంటకం చేయండి'
    },
    hi: {
      headline: 'स्वाद का जादू तैयार है! 🎉',
      sub: 'आपकी स्वादिष्ट रेसिपी तैयार है। परोसें और आनंद लें।',
      btn: 'दूसरी डिश बनाएं'
    }
  }[language] || {
    headline: 'Bon Appétit, Chef! 🎉',
    sub: 'Your dish is hot, aromatic, and ready to enjoy.',
    btn: 'Cook Another Dish'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-surface rounded-app max-w-sm w-full overflow-hidden shadow-2xl border border-forest/15 text-center p-5 space-y-4">
        {/* Celebration Trophy */}
        <div className="relative w-16 h-16 mx-auto rounded-full bg-forest flex items-center justify-center text-white shadow-mobile-cta animate-bounce">
          <Flame className="w-8 h-8 fill-saffron text-saffron" />
          <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
            <CheckCircle className="w-3.5 h-3.5" />
          </div>
        </div>

        <div className="space-y-1">
          <h2 className="text-xl font-extrabold text-ink tracking-tight">
            {t.headline}
          </h2>
          <p className="text-xs text-ink-muted">
            {t.sub}
          </p>
        </div>

        {/* Recipe Recap Card */}
        <div className="p-3 bg-cream-100 rounded-2xl border border-forest/10 flex items-center gap-3 text-left">
          <RecipeImage
            recipe={recipe}
            containerClassName="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-cream-200"
            className="w-full h-full object-cover"
            showAttributionBadge={false}
          />
          <div className="truncate">
            <span className="font-extrabold text-xs text-ink block truncate">
              {recipe.name}
            </span>
            <span className="text-[11px] text-forest font-bold">
              {recipe.servings} Servings • {recipe.totalTimeMinutes}m
            </span>
            <span className="text-[10px] text-ink-subtle block">
              All {recipe.steps.length} steps completed
            </span>
          </div>
        </div>

        {/* Primary Finish Button */}
        <div className="pt-1">
          <button
            onClick={onClose}
            className="w-full py-3 px-5 rounded-full bg-forest text-white font-extrabold text-xs shadow-mobile-cta hover:bg-forest-light active:scale-95 transition-all"
          >
            {t.btn}
          </button>
        </div>
      </div>
    </div>
  );
};
