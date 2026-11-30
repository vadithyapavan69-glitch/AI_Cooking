import React, { useState } from 'react';
import { ChefHat, Info, ExternalLink } from 'lucide-react';
import { Recipe } from '../types/recipe.js';

interface RecipeImageProps {
  recipe: Recipe;
  className?: string;
  containerClassName?: string;
  showAttributionBadge?: boolean;
  aspectRatioClass?: string;
  children?: React.ReactNode;
}

export const RecipeImage: React.FC<RecipeImageProps> = ({
  recipe,
  className = 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out',
  containerClassName = 'relative w-full h-full overflow-hidden bg-cream-200',
  showAttributionBadge = true,
  children
}) => {
  const [hasError, setHasError] = useState(false);
  const [showCreditTooltip, setShowCreditTooltip] = useState(false);

  const altText =
    recipe.imageSource?.altText ||
    `${recipe.name} (${recipe.nameTe || recipe.nameHi || ''}) - authentic ${recipe.cuisine || recipe.region || 'Indian'} preparation`;

  const hasPhoto = Boolean(recipe.imageUrl && !hasError);

  return (
    <div className={containerClassName}>
      {hasPhoto ? (
        <>
          <img
            src={recipe.imageUrl}
            alt={altText}
            className={className}
            loading="lazy"
            onError={() => setHasError(true)}
          />

          {/* Optional Photo Attribution Badge */}
          {showAttributionBadge && recipe.imageSource && (
            <div
              className="absolute bottom-2 right-2 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowCreditTooltip((prev) => !prev)}
                className="px-1.5 py-0.5 rounded-md bg-black/65 hover:bg-black/85 backdrop-blur-md text-[9px] text-cream-100 font-medium border border-white/15 flex items-center gap-1 shadow-xs transition-colors"
                title={`Photo Credit: ${recipe.imageSource.photographer || recipe.imageSource.source} (${recipe.imageSource.license || 'License'})`}
                aria-label="View photo credit and license"
              >
                <span className="text-[10px]">📷</span>
                <span className="truncate max-w-[80px]">{recipe.imageSource.source}</span>
                <Info className="w-2.5 h-2.5 text-saffron opacity-80" />
              </button>

              {/* Attribution Tooltip / Popover */}
              {showCreditTooltip && (
                <div
                  className="absolute bottom-6 right-0 w-52 p-2.5 rounded-xl bg-forest-dark/95 backdrop-blur-md text-white text-[10px] space-y-1 shadow-2xl border border-white/20 z-30 animate-fadeIn"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="font-bold text-saffron flex items-center justify-between">
                    <span>{recipe.imageSource.source}</span>
                    <button
                      onClick={() => setShowCreditTooltip(false)}
                      className="text-white/60 hover:text-white px-1 text-xs"
                    >
                      ✕
                    </button>
                  </div>
                  {recipe.imageSource.photographer && (
                    <div className="text-cream-200">
                      <span className="text-white/60">Creator: </span>
                      <span className="font-medium">{recipe.imageSource.photographer}</span>
                    </div>
                  )}
                  {recipe.imageSource.license && (
                    <div className="text-cream-200">
                      <span className="text-white/60">License: </span>
                      <span className="font-semibold text-emerald-300">{recipe.imageSource.license}</span>
                    </div>
                  )}
                  {recipe.imageSource.originalUrl && (
                    <a
                      href={recipe.imageSource.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[9px] text-amber-300 hover:underline pt-0.5"
                    >
                      <span>View original source</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        /* Tasteful Culinary Placeholder */
        <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-amber-900/90 via-forest to-emerald-950 text-white select-none relative overflow-hidden">
          {/* Decorative background circle pattern */}
          <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full border border-white/10" />
          <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full border border-white/10" />

          <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-xs flex items-center justify-center text-saffron mb-1.5 shadow-xs border border-white/15">
            <ChefHat className="w-5 h-5 text-saffron" />
          </div>

          <span className="font-extrabold text-xs text-center text-cream-100 tracking-tight line-clamp-1 max-w-[90%]">
            {recipe.nameTe || recipe.nameHi || recipe.name}
          </span>

          <span className="text-[10px] text-saffron-light font-medium mt-0.5 opacity-90">
            {recipe.cuisine || recipe.region || 'Authentic'} Cuisine
          </span>

          <span className="mt-1 text-[9px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-white/80 border border-white/10">
            Authentic Recipe
          </span>
        </div>
      )}

      {children}
    </div>
  );
};
