import { useState, useEffect, useRef, useCallback } from 'react';
import { SupportedLanguage } from '../types/recipe.js';

export interface UseSpeechRecognitionProps {
  language?: SupportedLanguage;
  onCommand?: (command: 'repeat' | 'pause' | 'resume' | 'next' | 'prev' | 'stop') => void;
  onIngredientDictated?: (text: string) => void;
}

export interface UseSpeechRecognitionReturn {
  isSupported: boolean;
  isListening: boolean;
  transcript: string;
  errorMessage: string | null;
  startListening: () => void;
  stopListening: () => void;
  resetTranscript: () => void;
}

export function useSpeechRecognition({
  language = 'en',
  onCommand,
  onIngredientDictated
}: UseSpeechRecognitionProps = {}): UseSpeechRecognitionReturn {
  const [isSupported, setIsSupported] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);
  const onCommandRef = useRef(onCommand);
  const onIngredientDictatedRef = useRef(onIngredientDictated);

  useEffect(() => {
    onCommandRef.current = onCommand;
    onIngredientDictatedRef.current = onIngredientDictated;
  }, [onCommand, onIngredientDictated]);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      setIsSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;

      const langMap: Record<SupportedLanguage, string> = {
        en: 'en-IN',
        te: 'te-IN',
        hi: 'hi-IN'
      };
      recognition.lang = langMap[language] || 'en-IN';

      recognition.onstart = () => {
        setIsListening(true);
        setErrorMessage(null);
      };

      recognition.onresult = (event: any) => {
        let currentInterim = '';
        let finalSentence = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalSentence += event.results[i][0].transcript;
          } else {
            currentInterim += event.results[i][0].transcript;
          }
        }

        const recognizedText = (finalSentence || currentInterim).trim();
        setTranscript(recognizedText);

        if (finalSentence) {
          const lower = finalSentence.toLowerCase().trim();

          // Command recognition for guided cooking
          if (onCommandRef.current) {
            if (
              lower.includes('next') ||
              lower.includes('forward') ||
              lower.includes('తర్వాత') ||
              lower.includes('ముందుకు') ||
              lower.includes('आगे') ||
              lower.includes('अगला')
            ) {
              onCommandRef.current('next');
            } else if (
              lower.includes('repeat') ||
              lower.includes('again') ||
              lower.includes('మళ్లీ') ||
              lower.includes('మరోసారి') ||
              lower.includes('दोहराओ') ||
              lower.includes('फिर से')
            ) {
              onCommandRef.current('repeat');
            } else if (
              lower.includes('pause') ||
              lower.includes('wait') ||
              lower.includes('ఆపు') ||
              lower.includes('నిలుపు') ||
              lower.includes('रुको') ||
              lower.includes('विराम')
            ) {
              onCommandRef.current('pause');
            } else if (
              lower.includes('resume') ||
              lower.includes('start') ||
              lower.includes('continue') ||
              lower.includes('మొదలు') ||
              lower.includes('కొనసాగించు') ||
              lower.includes('शुरू') ||
              lower.includes('जारी')
            ) {
              onCommandRef.current('resume');
            } else if (
              lower.includes('previous') ||
              lower.includes('back') ||
              lower.includes('వెనుక') ||
              lower.includes('పీచే')
            ) {
              onCommandRef.current('prev');
            } else if (
              lower.includes('stop') ||
              lower.includes('exit') ||
              lower.includes('ముగించు') ||
              lower.includes('ఖతం') ||
              lower.includes('बंद')
            ) {
              onCommandRef.current('stop');
            }
          }

          // Ingredient dictation callback
          if (onIngredientDictatedRef.current) {
            onIngredientDictatedRef.current(finalSentence);
          }
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('[SpeechRecognition] error:', event.error);
        if (event.error === 'not-allowed') {
          setErrorMessage('Microphone access was denied. Please allow microphone permissions in browser.');
        } else if (event.error === 'no-speech') {
          // Normal timeout when quiet
        } else {
          setErrorMessage(`Voice input error: ${event.error}`);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      setIsSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (_) {}
      }
    };
  }, [language]);

  const startListening = useCallback(() => {
    if (!isSupported || !recognitionRef.current) {
      setErrorMessage('Speech recognition is not supported in this browser. Use manual input.');
      return;
    }
    setErrorMessage(null);
    setTranscript('');
    try {
      recognitionRef.current.start();
    } catch (err: any) {
      console.warn('[SpeechRecognition] start err:', err);
    }
  }, [isSupported]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (_) {}
      setIsListening(false);
    }
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setErrorMessage(null);
  }, []);

  return {
    isSupported,
    isListening,
    transcript,
    errorMessage,
    startListening,
    stopListening,
    resetTranscript
  };
}
