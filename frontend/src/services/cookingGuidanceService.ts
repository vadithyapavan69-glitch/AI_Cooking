/**
 * Cooking Guidance Service — AI MANTRA
 * 
 * Re-exports from centralTranslationService to maintain backward compatibility,
 * and handles spoken voice guidance with accurate language tags and synchronized displayed text.
 */

import { SupportedLanguage } from '../types/recipe.js';
import {
  PRIMARY_LANG_CODES,
  hasScriptForLanguage,
  buildVoiceGuidanceAnnouncement,
  buildWelcomeAnnouncement,
  buildIngredientsAnnouncement,
  buildTimerStartAnnouncement,
  buildTimerCompleteAnnouncement,
  buildStepCompleteAnnouncement,
  buildHeatAdjustmentAnnouncement,
  buildRecipeCompleteAnnouncement,
  buildSubStepAnnouncement,
  getLocalizedStepInstruction,
  translateCookingText,
  translateIngredientName,
  pretranslateRecipeSteps,
  localizeRecipe,
  getLocalizedRecipeName,
  getLocalizedRecipeDescription
} from './centralTranslationService.js';

export {
  PRIMARY_LANG_CODES,
  hasScriptForLanguage,
  buildVoiceGuidanceAnnouncement,
  buildWelcomeAnnouncement,
  buildIngredientsAnnouncement,
  buildTimerStartAnnouncement,
  buildTimerCompleteAnnouncement,
  buildStepCompleteAnnouncement,
  buildHeatAdjustmentAnnouncement,
  buildRecipeCompleteAnnouncement,
  buildSubStepAnnouncement,
  getLocalizedStepInstruction,
  translateCookingText,
  translateIngredientName,
  pretranslateRecipeSteps,
  localizeRecipe,
  getLocalizedRecipeName,
  getLocalizedRecipeDescription
};

export interface CookingInstructionParam {
  stepNumber: number;
  totalSteps: number;
  instruction: string;
  instructionTe?: string;
  instructionHi?: string;
  tips?: string;
  tipsTe?: string;
  tipsHi?: string;
  heatLevel?: string;
  safetyNotes?: string;
  safetyNotesTe?: string;
  safetyNotesHi?: string;
}

export interface SpeakCookingInstructionOptions {
  step: CookingInstructionParam;
  language: SupportedLanguage;
  speakFn: (text: string, language?: SupportedLanguage) => void;
  prefixType?: 'step' | 'timerComplete' | 'repeat' | 'none';
  customPrefix?: string;
  displayedInstructionOverride?: string;
  announceTips?: boolean;
  announceHeat?: boolean;
  isMuted?: boolean;
}

export interface SpeakCookingInstructionResult {
  displayedInstruction: string;
  displayedTip?: string;
  spokenText: string;
  targetLanguage: SupportedLanguage;
  languageCode: 'te-IN' | 'hi-IN' | 'en-IN';
  isFallback: boolean;
}

/**
 * Centralized shared function for all cooking speech and text display.
 * Reads the EXACT localized Telugu cooking instruction displayed on screen.
 */
export async function speakCookingInstruction({
  step,
  language,
  speakFn,
  prefixType = 'step',
  customPrefix,
  displayedInstructionOverride,
  announceTips = true,
  announceHeat = true,
  isMuted = false
}: SpeakCookingInstructionOptions): Promise<SpeakCookingInstructionResult> {
  const languageCode = PRIMARY_LANG_CODES[language] || 'en-IN';

  // 1. Obtain accurately localized instruction (using displayed instruction override if provided for 100% parity)
  let translatedInstruction = displayedInstructionOverride || '';
  if (!translatedInstruction) {
    if (language === 'te' && step.instructionTe && hasScriptForLanguage(step.instructionTe, 'te')) {
      translatedInstruction = step.instructionTe;
    } else if (language === 'hi' && step.instructionHi && hasScriptForLanguage(step.instructionHi, 'hi')) {
      translatedInstruction = step.instructionHi;
    } else {
      translatedInstruction = await translateCookingText(step.instruction, language);
    }
  }

  // 2. Obtain localized tip if present
  let translatedTip: string | undefined = undefined;
  if (step.tips) {
    if (language === 'te' && step.tipsTe && hasScriptForLanguage(step.tipsTe, 'te')) {
      translatedTip = step.tipsTe;
    } else if (language === 'hi' && step.tipsHi && hasScriptForLanguage(step.tipsHi, 'hi')) {
      translatedTip = step.tipsHi;
    } else {
      translatedTip = await translateCookingText(step.tips, language);
    }
  }

  // 3. Construct culturally accurate spoken announcement text
  let spokenText = buildVoiceGuidanceAnnouncement({
    step: {
      ...step,
      instruction: translatedInstruction
    },
    language,
    prefixType: prefixType === 'none' ? 'repeat' : prefixType,
    customPrefix
  });

  // 4. Optionally append chef tips in Telugu
  if (announceTips && translatedTip) {
    if (language === 'te') {
      spokenText += ` చెఫ్ చిట్కా: ${translatedTip}`;
    } else if (language === 'hi') {
      spokenText += ` शेफ टिप: ${translatedTip}`;
    } else {
      spokenText += ` Chef tip: ${translatedTip}`;
    }
  }

  // 5. Optionally append heat adjustment note if provided
  if (announceHeat && step.heatLevel) {
    const heatGuidance = buildHeatAdjustmentAnnouncement(step.heatLevel, language);
    spokenText += ` ${heatGuidance}`;
  }

  // 6. Speak using the correct language tag (te-IN, hi-IN, en-IN)
  if (!isMuted && typeof speakFn === 'function') {
    speakFn(spokenText, language);
  }

  const isFallback = language !== 'en' && !hasScriptForLanguage(translatedInstruction, language);

  return {
    displayedInstruction: translatedInstruction,
    displayedTip: translatedTip,
    spokenText,
    targetLanguage: language,
    languageCode,
    isFallback
  };
}

/**
 * Announces session welcome with recipe title in user's language.
 */
export function speakWelcomeAnnouncement({
  recipeName,
  language,
  speakFn,
  isMuted = false
}: {
  recipeName: string;
  language: SupportedLanguage;
  speakFn: (text: string, language?: SupportedLanguage) => void;
  isMuted?: boolean;
}): string {
  const text = buildWelcomeAnnouncement(recipeName, language);
  if (!isMuted && typeof speakFn === 'function') {
    speakFn(text, language);
  }
  return text;
}

/**
 * Announces ingredients and quantities aloud.
 */
export function speakIngredientsAnnouncement({
  ingredients,
  language,
  speakFn,
  isMuted = false
}: {
  ingredients: { name: string; quantity: string }[];
  language: SupportedLanguage;
  speakFn: (text: string, language?: SupportedLanguage) => void;
  isMuted?: boolean;
}): string {
  const text = buildIngredientsAnnouncement(ingredients, language);
  if (!isMuted && typeof speakFn === 'function') {
    speakFn(text, language);
  }
  return text;
}

/**
 * Announces timer start in Telugu.
 */
export function speakTimerStartAnnouncement({
  durationSeconds,
  language,
  speakFn,
  isMuted = false
}: {
  durationSeconds: number;
  language: SupportedLanguage;
  speakFn: (text: string, language?: SupportedLanguage) => void;
  isMuted?: boolean;
}): string {
  const text = buildTimerStartAnnouncement(durationSeconds, language);
  if (!isMuted && typeof speakFn === 'function') {
    speakFn(text, language);
  }
  return text;
}

/**
 * Announces timer completion and next instruction.
 */
export function speakTimerCompleteAnnouncement({
  nextStepInstruction,
  language,
  speakFn,
  isMuted = false
}: {
  nextStepInstruction: string;
  language: SupportedLanguage;
  speakFn: (text: string, language?: SupportedLanguage) => void;
  isMuted?: boolean;
}): string {
  const text = buildTimerCompleteAnnouncement(nextStepInstruction, language);
  if (!isMuted && typeof speakFn === 'function') {
    speakFn(text, language);
  }
  return text;
}

/**
 * Announces step completion transition.
 */
export function speakStepCompleteAnnouncement({
  nextStepNumber,
  totalSteps,
  language,
  speakFn,
  isMuted = false
}: {
  nextStepNumber: number;
  totalSteps: number;
  language: SupportedLanguage;
  speakFn: (text: string, language?: SupportedLanguage) => void;
  isMuted?: boolean;
}): string {
  const text = buildStepCompleteAnnouncement(nextStepNumber, totalSteps, language);
  if (!isMuted && typeof speakFn === 'function') {
    speakFn(text, language);
  }
  return text;
}

/**
 * Announces heat guidance.
 */
export function speakHeatAdjustmentAnnouncement({
  heatLevel,
  language,
  speakFn,
  isMuted = false
}: {
  heatLevel: string;
  language: SupportedLanguage;
  speakFn: (text: string, language?: SupportedLanguage) => void;
  isMuted?: boolean;
}): string {
  const text = buildHeatAdjustmentAnnouncement(heatLevel, language);
  if (!isMuted && typeof speakFn === 'function') {
    speakFn(text, language);
  }
  return text;
}

/**
 * Announces recipe completion with congratulations.
 */
export function speakRecipeCompleteAnnouncement({
  recipeName,
  language,
  speakFn,
  isMuted = false
}: {
  recipeName: string;
  language: SupportedLanguage;
  speakFn: (text: string, language?: SupportedLanguage) => void;
  isMuted?: boolean;
}): string {
  const text = buildRecipeCompleteAnnouncement(recipeName, language);
  if (!isMuted && typeof speakFn === 'function') {
    speakFn(text, language);
  }
  return text;
}

/**
 * Announces active sub-step instruction.
 */
export function speakSubStepInstruction({
  subStep,
  language,
  speakFn,
  isMuted = false
}: {
  subStep: { subStepNumber: string; instruction: string; instructionTe?: string; instructionHi?: string };
  language: SupportedLanguage;
  speakFn: (text: string, language?: SupportedLanguage) => void;
  isMuted?: boolean;
}): string {
  const text = buildSubStepAnnouncement(subStep, language);
  if (!isMuted && typeof speakFn === 'function') {
    speakFn(text, language);
  }
  return text;
}
