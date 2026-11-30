import { useState, useEffect, useRef, useCallback } from 'react';
import { SupportedLanguage } from '../types/recipe.js';

export type SpeechPlaybackState = 'idle' | 'speaking' | 'paused';

export interface UseSpeechSynthesisReturn {
  isSupported: boolean;
  isSpeaking: boolean;
  isPaused: boolean;
  playbackState: SpeechPlaybackState;
  isMuted: boolean;
  rate: number;
  volume: number;
  selectedVoice: SpeechSynthesisVoice | null;
  availableVoices: SpeechSynthesisVoice[];
  isLanguageVoiceAvailable: boolean;
  hasNativeVoice: boolean;
  isFallbackVoiceActive: boolean;
  allowFallbackVoice: boolean;
  deviceVoiceLimitationNotice: string | null;
  hasVoiceForLanguage: (lang: SupportedLanguage) => boolean;
  speak: (text: string, language?: SupportedLanguage) => void;
  stop: () => void;
  pause: () => void;
  resume: () => void;
  replay: () => void;
  toggleMute: () => void;
  setRate: (rate: number) => void;
  setVolume: (volume: number) => void;
  setAllowFallbackVoice: (allow: boolean) => void;
}

// BCP 47 primary language tags
export const PRIMARY_LANG_TAGS: Record<SupportedLanguage, string> = {
  te: 'te-IN',
  hi: 'hi-IN',
  en: 'en-IN'
};

const LANG_TAG_CANDIDATES: Record<SupportedLanguage, string[]> = {
  te: ['te-IN', 'te_IN', 'te'],
  hi: ['hi-IN', 'hi_IN', 'hi'],
  en: ['en-IN', 'en-US', 'en-GB', 'en']
};

/**
 * Splits long instructions into natural sentence and clause chunks (max ~150 chars).
 * Prevents Web Speech API silent stalls and truncation on Android/Chrome/Windows.
 */
export function chunkTextForSpeech(text: string, maxChunkLength: number = 150): string[] {
  if (!text) return [];
  const clean = text.trim();
  if (clean.length <= maxChunkLength) return [clean];

  // Split on punctuation: period, exclamation, question mark, Devanagari danda, semicolon, newline
  const regex = /[^.!?।;\n]+(?:[.!?।;\n]+|$)/g;
  const rawParts = clean.match(regex) || [clean];
  const chunks: string[] = [];
  let buffer = '';

  for (const part of rawParts) {
    const trimmed = part.trim();
    if (!trimmed) continue;

    if (buffer.length + trimmed.length + 1 <= maxChunkLength) {
      buffer = buffer ? `${buffer} ${trimmed}` : trimmed;
    } else {
      if (buffer) {
        chunks.push(buffer);
        buffer = '';
      }
      if (trimmed.length > maxChunkLength) {
        // Break long clause on commas
        const subClauses = trimmed.split(/,\s*/);
        for (const sub of subClauses) {
          const subTrim = sub.trim();
          if (!subTrim) continue;
          if (buffer.length + subTrim.length + 2 <= maxChunkLength) {
            buffer = buffer ? `${buffer}, ${subTrim}` : subTrim;
          } else {
            if (buffer) chunks.push(buffer);
            buffer = subTrim;
          }
        }
      } else {
        buffer = trimmed;
      }
    }
  }
  if (buffer) chunks.push(buffer);

  return chunks.filter((c) => c.trim().length > 0);
}

export function useSpeechSynthesis(currentLanguage: SupportedLanguage = 'en'): UseSpeechSynthesisReturn {
  const [isSupported, setIsSupported] = useState<boolean>(false);
  const [playbackState, setPlaybackState] = useState<SpeechPlaybackState>('idle');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  // Default to 0.88x rate: comfortable, unhurried, natural home-cook cadence for Telugu & Indian recipes
  const [rate, setRateState] = useState<number>(0.88);
  const [volume, setVolumeState] = useState<number>(1.0);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [allowFallbackVoice, setAllowFallbackVoiceState] = useState<boolean>(false);

  const isMutedRef = useRef<boolean>(false);
  isMutedRef.current = isMuted;

  const rateRef = useRef<number>(0.88);
  rateRef.current = rate;

  const volumeRef = useRef<number>(1.0);
  volumeRef.current = volume;

  const allowFallbackVoiceRef = useRef<boolean>(false);
  allowFallbackVoiceRef.current = allowFallbackVoice;

  const lastSpokenTextRef = useRef<string>('');
  const lastLanguageRef = useRef<SupportedLanguage>(currentLanguage);

  const utteranceIdRef = useRef<number>(0);
  const chunkQueueRef = useRef<{
    id: number;
    chunks: string[];
    index: number;
    targetLanguage: SupportedLanguage;
    voice: SpeechSynthesisVoice | null;
  } | null>(null);

  // Find genuine native voice for a language
  const findNativeVoice = useCallback(
    (lang: SupportedLanguage, voiceList: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null => {
      if (voiceList.length === 0) return null;

      const candidates = LANG_TAG_CANDIDATES[lang] || ['en-IN', 'en-US'];

      // 1. Exact candidate match
      for (const tag of candidates) {
        const matches = voiceList.filter(
          (v) => v.lang.toLowerCase().replace('_', '-') === tag.toLowerCase()
        );
        if (matches.length > 0) {
          // Prefer natural, Google, or local female/male voices
          const preferred = matches.find(
            (v) =>
              v.name.toLowerCase().includes('natural') ||
              v.name.toLowerCase().includes('google') ||
              v.name.toLowerCase().includes('mohan') ||
              v.name.toLowerCase().includes('shruti') ||
              v.name.toLowerCase().includes('swara') ||
              v.name.toLowerCase().includes('lekha')
          );
          return preferred || matches[0];
        }
      }

      // 2. Prefix match (e.g. starts with 'te' or 'hi')
      const langPrefix = lang.toLowerCase();
      const prefixMatches = voiceList.filter((v) =>
        v.lang.toLowerCase().startsWith(langPrefix)
      );
      if (prefixMatches.length > 0) {
        return prefixMatches[0];
      }

      return null;
    },
    []
  );

  // Find fallback voice when native voice is unavailable
  const findFallbackVoice = useCallback(
    (voiceList: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null => {
      if (voiceList.length === 0) return null;

      // Prefer Indian English voice for Indian cuisine context
      const inVoices = voiceList.filter(
        (v) => v.lang.toLowerCase().replace('_', '-') === 'en-in'
      );
      if (inVoices.length > 0) return inVoices[0];

      // Otherwise system default voice
      const defaultVoice = voiceList.find((v) => v.default);
      return defaultVoice || voiceList[0] || null;
    },
    []
  );

  // Load and refresh available voices with robust retries
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setIsSupported(true);

      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        if (voices.length > 0) {
          setAvailableVoices(voices);
        }
      };

      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;

      // Chrome/Android can be asynchronous; poll shortly to catch early voice population
      const t1 = setTimeout(loadVoices, 150);
      const t2 = setTimeout(loadVoices, 500);
      const t3 = setTimeout(loadVoices, 1200);

      const handleBeforeUnload = () => {
        window.speechSynthesis.cancel();
      };
      window.addEventListener('beforeunload', handleBeforeUnload);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        window.removeEventListener('beforeunload', handleBeforeUnload);
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
      };
    } else {
      setIsSupported(false);
    }
  }, []);

  // Determine active voice for current language
  const nativeVoice = findNativeVoice(currentLanguage, availableVoices);
  const hasNativeVoice = nativeVoice !== null;
  const fallbackVoice = !hasNativeVoice && allowFallbackVoice ? findFallbackVoice(availableVoices) : null;
  const activeVoice = nativeVoice || fallbackVoice;
  const isFallbackVoiceActive = !hasNativeVoice && fallbackVoice !== null;

  useEffect(() => {
    setSelectedVoice(activeVoice);
  }, [activeVoice]);

  // Clean stop that aborts any active queue and cancels synthesis
  const stop = useCallback(() => {
    utteranceIdRef.current++;
    chunkQueueRef.current = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPlaybackState('idle');
  }, []);

  // Internal function to play chunks sequentially
  const playNextChunk = useCallback(() => {
    const queue = chunkQueueRef.current;
    if (!queue || queue.index >= queue.chunks.length) {
      chunkQueueRef.current = null;
      setPlaybackState('idle');
      return;
    }

    const currentText = queue.chunks[queue.index];
    const currentId = queue.id;
    const utterance = new SpeechSynthesisUtterance(currentText);

    utterance.rate = rateRef.current;
    utterance.pitch = 1.0;
    utterance.volume = volumeRef.current;

    if (queue.voice) {
      utterance.voice = queue.voice;
      utterance.lang = queue.voice.lang;
    } else {
      utterance.lang = PRIMARY_LANG_TAGS[queue.targetLanguage] || 'en-IN';
    }

    utterance.onstart = () => {
      if (utteranceIdRef.current === currentId) {
        setPlaybackState('speaking');
      }
    };

    utterance.onend = () => {
      if (utteranceIdRef.current !== currentId) return;

      if (queue.index + 1 < queue.chunks.length) {
        queue.index++;
        playNextChunk();
      } else {
        chunkQueueRef.current = null;
        setPlaybackState('idle');
      }
    };

    utterance.onpause = () => {
      if (utteranceIdRef.current === currentId) {
        setPlaybackState('paused');
      }
    };

    utterance.onresume = () => {
      if (utteranceIdRef.current === currentId) {
        setPlaybackState('speaking');
      }
    };

    utterance.onerror = (e) => {
      if (utteranceIdRef.current !== currentId) return;
      if (e.error !== 'interrupted' && e.error !== 'canceled') {
        console.warn(`[SpeechSynthesis] Note during speech playback:`, e.error);
      }
      // If error occurs, advance to next chunk gracefully rather than dying
      if (queue.index + 1 < queue.chunks.length) {
        queue.index++;
        playNextChunk();
      } else {
        chunkQueueRef.current = null;
        setPlaybackState('idle');
      }
    };

    try {
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn('[SpeechSynthesis] speak() call failed:', err);
      setPlaybackState('idle');
    }
  }, []);

  const speak = useCallback(
    (text: string, language?: SupportedLanguage) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || isMutedRef.current) {
        return;
      }

      const cleanText = text.trim();
      if (!cleanText) return;

      const targetLanguage = language || currentLanguage;
      lastSpokenTextRef.current = cleanText;
      lastLanguageRef.current = targetLanguage;

      // Cancel previous utterance and advance operation ID to prevent overlaps/echoes
      const newUtteranceId = ++utteranceIdRef.current;
      window.speechSynthesis.cancel();

      // Resolve voice
      const liveVoices = window.speechSynthesis.getVoices();
      const voiceList = liveVoices.length > 0 ? liveVoices : availableVoices;
      const targetNativeVoice = findNativeVoice(targetLanguage, voiceList);
      let targetVoice = targetNativeVoice;

      if (!targetNativeVoice) {
        if (allowFallbackVoiceRef.current) {
          targetVoice = findFallbackVoice(voiceList);
        } else {
          // If no native voice and fallback not enabled, remain silent and notify user
          console.warn(
            `[SpeechSynthesis] Native ${targetLanguage} voice not installed on this browser. Enable fallback voice or install native voice pack.`
          );
          setPlaybackState('idle');
          return;
        }
      }

      // Chunk long instructions to avoid browser speech synthesis cutoffs
      const chunks = chunkTextForSpeech(cleanText, 150);
      if (chunks.length === 0) {
        setPlaybackState('idle');
        return;
      }

      chunkQueueRef.current = {
        id: newUtteranceId,
        chunks,
        index: 0,
        targetLanguage,
        voice: targetVoice
      };

      playNextChunk();
    },
    [currentLanguage, availableVoices, findNativeVoice, findFallbackVoice, playNextChunk]
  );

  const pause = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
      setPlaybackState('paused');
    }
  }, []);

  const resume = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        setPlaybackState('speaking');
      } else if (playbackState === 'paused' && lastSpokenTextRef.current) {
        speak(lastSpokenTextRef.current, lastLanguageRef.current);
      }
    }
  }, [playbackState, speak]);

  const replay = useCallback(() => {
    if (lastSpokenTextRef.current) {
      speak(lastSpokenTextRef.current, lastLanguageRef.current);
    }
  }, [speak]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        utteranceIdRef.current++;
        chunkQueueRef.current = null;
        window.speechSynthesis.cancel();
        setPlaybackState('idle');
      }
      return next;
    });
  }, []);

  const setRate = useCallback((newRate: number) => {
    setRateState(newRate);
  }, []);

  const setVolume = useCallback((newVolume: number) => {
    setVolumeState(Math.max(0, Math.min(1, newVolume)));
  }, []);

  const setAllowFallbackVoice = useCallback((allow: boolean) => {
    setAllowFallbackVoiceState(allow);
  }, []);

  const hasVoiceForLanguage = useCallback(
    (lang: SupportedLanguage): boolean => {
      const liveVoices =
        typeof window !== 'undefined' && 'speechSynthesis' in window
          ? window.speechSynthesis.getVoices()
          : availableVoices;
      const list = liveVoices.length > 0 ? liveVoices : availableVoices;
      return findNativeVoice(lang, list) !== null;
    },
    [availableVoices, findNativeVoice]
  );

  const isLanguageVoiceAvailable = hasNativeVoice || (allowFallbackVoice && fallbackVoice !== null);

  const deviceVoiceLimitationNotice = hasNativeVoice
    ? null
    : currentLanguage === 'te'
    ? 'మీ సిస్టమ్‌లో స్థానిక తెలుగు వాయిస్ (te-IN) కనుగొనబడలేదు. మీరు క్రింద ఉన్న "ఫాల్‌బ్యాక్ వాయిస్" ఎంపికను ఉపయోగించవచ్చు, లేదా సెట్టింగ్స్ నుండి తెలుగు స్పీచ్ ప్యాక్ ఇన్‌స్టాల్ చేయండి.'
    : currentLanguage === 'hi'
    ? 'आपके सिस्टम में हिंदी वॉइस (hi-IN) नहीं मिला। फ़ॉलबैक वॉइस का उपयोग कर सकते हैं।'
    : 'No English voice found on this device.';

  return {
    isSupported,
    isSpeaking: playbackState === 'speaking',
    isPaused: playbackState === 'paused',
    playbackState,
    isMuted,
    rate,
    volume,
    selectedVoice,
    availableVoices,
    isLanguageVoiceAvailable,
    hasNativeVoice,
    isFallbackVoiceActive,
    allowFallbackVoice,
    deviceVoiceLimitationNotice,
    hasVoiceForLanguage,
    speak,
    stop,
    pause,
    resume,
    replay,
    toggleMute,
    setRate,
    setVolume,
    setAllowFallbackVoice
  };
}
