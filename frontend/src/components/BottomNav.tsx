import React from 'react';
import { Home, Refrigerator, CalendarDays, ShoppingCart, Carrot, ChefHat, Bookmark } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.js';

export type MainTabType = 'home' | 'fridge' | 'planner' | 'grocery' | 'discover' | 'cook' | 'saved';

interface BottomNavProps {
  activeTab: MainTabType;
  onTabChange: (tab: MainTabType) => void;
  savedCount: number;
  hasActiveCookingRecipe?: boolean;
  fridgeExpiringCount?: number;
  groceryPendingCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  savedCount,
  hasActiveCookingRecipe = false,
  fridgeExpiringCount = 0,
  groceryPendingCount = 0
}) => {
  const { t } = useLanguage();

  const navItems: {
    id: MainTabType;
    label: string;
    icon: React.ReactNode;
    badge?: number | string;
    badgeColor?: string;
    hasIndicator?: boolean;
  }[] = [
    {
      id: 'home',
      label: t('navHome') || 'Home',
      icon: <Home className="w-4 h-4 sm:w-5 sm:h-5" />
    },
    {
      id: 'fridge',
      label: t('navFridge') || 'Fridge',
      icon: <Refrigerator className="w-4 h-4 sm:w-5 sm:h-5" />,
      badge: fridgeExpiringCount > 0 ? fridgeExpiringCount : undefined,
      badgeColor: 'bg-amber-600'
    },
    {
      id: 'planner',
      label: t('navPlanner') || 'Planner',
      icon: <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5" />
    },
    {
      id: 'grocery',
      label: t('navGrocery') || 'Grocery',
      icon: <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />,
      badge: groceryPendingCount > 0 ? groceryPendingCount : undefined,
      badgeColor: 'bg-saffron'
    },
    {
      id: 'discover',
      label: t('navDiscover') || 'Recipes',
      icon: <Carrot className="w-4 h-4 sm:w-5 sm:h-5" />
    },
    {
      id: 'saved',
      label: t('navSaved') || 'Vault',
      icon: <Bookmark className="w-4 h-4 sm:w-5 sm:h-5" />,
      badge: savedCount > 0 ? savedCount : undefined,
      badgeColor: 'bg-forest'
    }
  ];

  return (
    <>
      {/* Floating Active Cooking Banner if a recipe is currently being cooked and user navigated away */}
      {hasActiveCookingRecipe && activeTab !== 'cook' && (
        <div className="fixed bottom-16 sm:bottom-20 left-4 right-4 z-40 max-w-md mx-auto animate-fadeIn">
          <button
            onClick={() => onTabChange('cook')}
            className="w-full px-4 py-2.5 rounded-2xl bg-gradient-to-r from-forest to-forest-dark text-white shadow-xl border border-saffron/40 flex items-center justify-between active:scale-98 transition-all"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <div className="text-left leading-tight">
                <span className="font-extrabold text-xs text-saffron-light block">
                  Cooking in Progress
                </span>
                <span className="text-[10px] text-cream-200">
                  Tap to resume step timer & voice guidance
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-saffron text-white text-xs font-black">
              <ChefHat className="w-3.5 h-3.5" />
              <span>Resume</span>
            </div>
          </button>
        </div>
      )}

      {/* Main Bottom Navigation Bar */}
      <nav
        aria-label="Main Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-xl border-t border-forest/10 px-1.5 sm:px-4 py-1 sm:py-2 flex items-center justify-around shadow-mobile-app max-w-5xl mx-auto sm:rounded-t-2xl"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-tab-${item.id}`}
              onClick={() => onTabChange(item.id)}
              className={`relative flex flex-col items-center justify-center py-1 px-1.5 sm:px-3 rounded-2xl transition-all duration-200 active:scale-95 min-w-[48px] sm:min-w-[64px] ${
                isActive
                  ? 'text-forest font-extrabold'
                  : 'text-ink-muted hover:text-ink font-semibold'
              }`}
            >
              {/* Active Pill Highlight */}
              {isActive && (
                <span className="absolute inset-0 bg-forest-surface/80 rounded-2xl -z-10 animate-fadeIn" />
              )}

              <div className="relative">
                <span className={`block transition-transform duration-200 ${isActive ? 'scale-110 text-forest' : ''}`}>
                  {item.icon}
                </span>

                {/* Badge Notification */}
                {item.badge !== undefined && (
                  <span
                    className={`absolute -top-1.5 -right-2.5 min-w-[15px] h-3.5 px-1 rounded-full text-white text-[8px] font-black flex items-center justify-center shadow-2xs ${
                      item.badgeColor || 'bg-saffron'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}

                {/* Active Indicator */}
                {item.hasIndicator && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500 animate-pulse border border-white" />
                )}
              </div>

              <span
                className={`text-[9.5px] sm:text-[11px] mt-0.5 tracking-tight transition-colors ${
                  isActive ? 'font-extrabold text-forest' : 'text-ink-muted'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
