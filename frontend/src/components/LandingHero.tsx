import React from 'react';
import { Sparkles, Utensils, ChefHat } from 'lucide-react';
import { SupportedLanguage } from '../types/recipe.js';

interface LandingHeroProps {
  language: SupportedLanguage;
}

export const LandingHero: React.FC<LandingHeroProps> = ({ language }) => {
  const content = {
    en: {
      headline: 'What are we cooking today, Chef? 🍳',
      subtitle: 'Tell me your ingredients or snap a photo. I’ll guide you step by step.',
      pill: 'AI Cooking Assistant'
    },
    te: {
      headline: 'ఈరోజు మనం ఏమి వండుకుందాం? 🍳',
      subtitle: 'మీ వద్ద ఉన్న పదార్థాలను చెప్పండి. నేను అంచెలవారీగా సహాయం చేస్తాను.',
      pill: 'వంటల మార్గదర్శి'
    },
    hi: {
      headline: 'आज हम क्या बना रहे हैं, शेफ? 🍳',
      subtitle: 'अपनी सामग्री बताएं या फोटो लें। मैं आपको कदम-दर-कदम गाइड करूंगा।',
      pill: 'एआई कुकिंग असिस्टेंट'
    }
  };

  const c = content[language] || content.en;

  return (
    <div className="relative rounded-app overflow-hidden bg-forest text-white p-4 shadow-mobile-card">
      {/* Background High-End Culinary Photography with Rich Gradient Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
          alt="Gourmet dish background"
          className="w-full h-full object-cover opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/80 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-bold tracking-wide text-saffron-light border border-white/10">
          <Sparkles className="w-3 h-3 text-saffron" />
          <span>{c.pill}</span>
        </div>

        <h1 className="text-xl font-extrabold tracking-tight leading-snug text-cream-50">
          {c.headline}
        </h1>

        <p className="text-xs text-cream-200/90 leading-relaxed max-w-xs">
          {c.subtitle}
        </p>
      </div>
    </div>
  );
};
