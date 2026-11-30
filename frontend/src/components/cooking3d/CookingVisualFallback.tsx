import React from 'react';
import { VisualActionId, getActionTitle, getActionDescription } from '../../services/cookingVisualResolver.js';
import { SupportedLanguage } from '../../types/recipe.js';
import {
  Sparkles,
  Flame,
  ChefHat,
  RotateCw,
  Waves,
  UtensilsCrossed,
  Droplets,
  Layers,
  CircleDot
} from 'lucide-react';

interface CookingVisualFallbackProps {
  actionId: VisualActionId;
  language: SupportedLanguage;
  recipeImageUrl?: string;
  recipeName?: string;
  className?: string;
}

export const CookingVisualFallback: React.FC<CookingVisualFallbackProps> = ({
  actionId,
  language,
  recipeImageUrl,
  recipeName,
  className = ''
}) => {
  const title = getActionTitle(actionId, language);
  const description = getActionDescription(actionId, language);

  const getActionIcon = () => {
    switch (actionId) {
      case 'wash_vegetables':
      case 'soak_ingredients':
        return <Droplets className="w-10 h-10 text-cyan-500" />;
      case 'chop_vegetables':
        return <UtensilsCrossed className="w-10 h-10 text-amber-600" />;
      case 'pour_oil':
      case 'add_spices':
      case 'fry_saute':
      case 'stir_masala':
        return <Flame className="w-10 h-10 text-saffron" />;
      case 'boil_simmer':
        return <Waves className="w-10 h-10 text-sky-500" />;
      case 'layer_biryani':
      case 'cover_pot':
        return <Layers className="w-10 h-10 text-emerald-600" />;
      case 'roll_roti':
      case 'cook_roti':
      case 'knead_dough':
        return <CircleDot className="w-10 h-10 text-amber-600" />;
      case 'grind_chutney':
        return <RotateCw className="w-10 h-10 text-rose-600" />;
      default:
        return <ChefHat className="w-10 h-10 text-forest" />;
    }
  };

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br from-cream-100 via-cream-50 to-cream-200 flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden ${className}`}
    >
      {/* Background recipe watermark image if available */}
      {recipeImageUrl && (
        <img
          src={recipeImageUrl}
          alt={recipeName || title}
          className="absolute inset-0 w-full h-full object-cover filter blur-xs opacity-15"
          loading="lazy"
        />
      )}

      {/* Floating Action Emblem */}
      <div className="relative z-10 space-y-3 max-w-sm">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-white shadow-md border border-forest/15 flex items-center justify-center transform hover:scale-105 transition-transform">
          {getActionIcon()}
        </div>

        <div className="space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full bg-forest text-white shadow-xs inline-block">
            {language === 'te' ? 'వంట దశ చిత్రం' : language === 'hi' ? 'कुकिंग स्टेप विज़ुअल' : 'Culinary Action Guide'}
          </span>
          <h3 className="text-base sm:text-lg font-black text-ink">{title}</h3>
          <p className="text-xs text-ink-muted leading-relaxed font-medium">{description}</p>
        </div>
      </div>
    </div>
  );
};
