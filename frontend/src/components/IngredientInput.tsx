import React, { useState } from 'react';
import {
  Plus,
  X,
  Mic,
  MicOff,
  Camera,
  Sparkles,
  Utensils,
  RotateCcw
} from 'lucide-react';
import { SupportedLanguage } from '../types/recipe.js';

interface IngredientInputProps {
  ingredients: string[];
  onAddIngredient: (item: string) => void;
  onRemoveIngredient: (index: number) => void;
  onClearAll: () => void;
  onOpenScanner: () => void;
  onFindRecipes: () => void;
  onTryExample: () => void;
  isLoading: boolean;
  language: SupportedLanguage;
  isListening: boolean;
  onToggleSpeechRecognition: () => void;
  speechTranscript: string;
}

export const IngredientInput: React.FC<IngredientInputProps> = ({
  ingredients,
  onAddIngredient,
  onRemoveIngredient,
  onClearAll,
  onOpenScanner,
  onFindRecipes,
  onTryExample,
  isLoading,
  language,
  isListening,
  onToggleSpeechRecognition,
  speechTranscript
}) => {
  const [inputText, setInputText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const quickPills: { name: string; emoji: string }[] = [
    { name: 'Tomatoes', emoji: '🍅' },
    { name: 'Onions', emoji: '🧅' },
    { name: 'Rice', emoji: '🍚' },
    { name: 'Potatoes', emoji: '🥔' },
    { name: 'Eggs', emoji: '🥚' },
    { name: 'Garlic', emoji: '🧄' },
    { name: 'Paneer', emoji: '🧀' }
  ];

  const handleAdd = (val?: string) => {
    const raw = (val !== undefined ? val : inputText).trim();
    if (!raw) {
      setErrorMsg('Type an ingredient or select one below');
      return;
    }
    setErrorMsg(null);

    const items = raw.split(',').map((s) => s.trim()).filter(Boolean);
    items.forEach((item) => onAddIngredient(item));

    if (val === undefined) {
      setInputText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  const labels = {
    en: {
      placeholder: 'Add ingredient (e.g. rice, tomatoes)...',
      findBtn: `Find Recipes (${ingredients.length})`,
      findBtnEmpty: 'Find Recipes',
      quickTitle: 'Quick additions',
      emptyHint: 'Your pantry is empty. Type, speak, or scan ingredients!'
    },
    te: {
      placeholder: 'పదార్థం పేరు నమోదు చేయండి...',
      findBtn: `వంటకాలు కనుగొనండి (${ingredients.length})`,
      findBtnEmpty: 'వంటకాలు కనుగొనండి',
      quickTitle: 'త్వరిత ఎంపికలు',
      emptyHint: 'పదార్థాలను టైప్ చేయండి, మాట్లాడండి లేదా స్కాన్ చేయండి!'
    },
    hi: {
      placeholder: 'सामग्री लिखें (जैसे चावल, टमाटर)...',
      findBtn: `रेसिपी खोजें (${ingredients.length})`,
      findBtnEmpty: 'रेसिपी खोजें',
      quickTitle: 'जल्दी से जोड़ें',
      emptyHint: 'सामग्री टाइप करें, बोलें या फोटो लें!'
    }
  };

  const l = labels[language] || labels.en;

  return (
    <div className="bg-surface rounded-app p-4 shadow-mobile-card border border-forest/10 space-y-3.5">
      {/* Search & Input Bar with Embedded Camera and Mic Actions */}
      <div className="space-y-1.5">
        <div className="relative flex items-center bg-cream-100 rounded-full border border-forest/15 px-3 py-1.5 shadow-inner focus-within:border-forest focus-within:ring-2 focus-within:ring-forest/10 transition-all">
          <input
            type="text"
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            onKeyDown={handleKeyDown}
            placeholder={l.placeholder}
            className="w-full bg-transparent border-0 p-1 text-xs sm:text-sm text-ink placeholder:text-ink-subtle focus:ring-0 focus:outline-none"
          />

          {inputText && (
            <button
              onClick={() => setInputText('')}
              className="p-1 text-ink-subtle hover:text-ink mr-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Action Icons right inside the input container */}
          <div className="flex items-center gap-1 shrink-0">
            {/* Camera Scan Button */}
            <button
              onClick={onOpenScanner}
              title="Scan ingredients photo"
              className="p-1.5 rounded-full text-forest hover:bg-cream-200 active:scale-95 transition-all"
            >
              <Camera className="w-4 h-4" />
            </button>

            {/* Voice Dictation Button */}
            <button
              onClick={onToggleSpeechRecognition}
              title={isListening ? 'Listening...' : 'Voice input'}
              className={`p-1.5 rounded-full transition-all active:scale-95 ${
                isListening
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'text-forest hover:bg-cream-200'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Add Plus Button */}
            <button
              onClick={() => handleAdd()}
              className="p-1.5 rounded-full bg-forest text-white hover:bg-forest-light active:scale-90 transition-all shadow-xs"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Speech Recognition Feedback */}
        {isListening && (
          <div className="flex items-center gap-2 px-3 py-1 bg-rose-50 border border-rose-200 rounded-full text-[11px] text-rose-700 animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            <span className="truncate">
              {speechTranscript ? `"${speechTranscript}"` : 'Listening... Speak your ingredients'}
            </span>
          </div>
        )}

        {errorMsg && <p className="text-[11px] font-semibold text-rose-600 px-2">{errorMsg}</p>}
      </div>

      {/* Ingredient Chips Area */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-bold text-ink-muted">
          <span>YOUR INGREDIENTS ({ingredients.length})</span>
          {ingredients.length > 0 && (
            <button
              onClick={onClearAll}
              className="text-rose-600 hover:text-rose-700 font-semibold"
            >
              Clear all
            </button>
          )}
        </div>

        {ingredients.length === 0 ? (
          <p className="text-xs text-ink-subtle py-2 text-center bg-cream-100/60 rounded-2xl border border-dashed border-forest/10">
            {l.emptyHint}
          </p>
        ) : (
          <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto no-scrollbar py-0.5">
            {ingredients.map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-surface text-forest-dark border border-forest/15 text-xs font-semibold shadow-xs transition-transform active:scale-95"
              >
                <span>{item}</span>
                <button
                  onClick={() => onRemoveIngredient(idx)}
                  className="hover:text-rose-600 active:scale-90"
                  aria-label={`Remove ${item}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Quick Suggestions Pills */}
      <div className="space-y-1 pt-1">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-ink-subtle">
          {l.quickTitle}
        </span>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {quickPills.map((pill) => {
            const isAdded = ingredients.some(
              (i) => i.toLowerCase() === pill.name.toLowerCase()
            );
            return (
              <button
                key={pill.name}
                onClick={() => handleAdd(pill.name)}
                disabled={isAdded}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all active:scale-95 border ${
                  isAdded
                    ? 'bg-cream-200/50 text-ink-subtle border-transparent cursor-default'
                    : 'bg-cream-100 text-ink hover:bg-forest hover:text-white border-forest/10'
                }`}
              >
                <span>{pill.emoji}</span>
                <span>{pill.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Touch Actions: Find Recipes CTA & Try Sample */}
      <div className="space-y-2 pt-1">
        <button
          onClick={onFindRecipes}
          disabled={isLoading || ingredients.length === 0}
          className={`w-full py-3.5 px-4 rounded-full font-extrabold text-sm text-white flex items-center justify-center gap-2 shadow-mobile-cta active:scale-98 transition-all ${
            isLoading || ingredients.length === 0
              ? 'bg-ink-subtle/50 shadow-none cursor-not-allowed'
              : 'bg-gradient-to-r from-saffron to-saffron-dark hover:opacity-95'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>{isLoading ? 'Creating Recipes...' : ingredients.length > 0 ? l.findBtn : l.findBtnEmpty}</span>
        </button>

        <button
          onClick={onTryExample}
          className="w-full py-2 text-center text-xs font-bold text-forest hover:text-forest-light transition-colors"
        >
          ✨ Try with sample pantry ingredients
        </button>
      </div>
    </div>
  );
};
