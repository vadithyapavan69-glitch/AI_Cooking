import { useState, useEffect, useRef, useCallback } from 'react';
import { CookingStep } from '../types/recipe.js';

export interface UseCookingTimerProps {
  steps: CookingStep[];
  currentStepIndex: number;
  onStepComplete?: (completedStepIndex: number) => void;
  onTimerStart?: (durationSeconds: number) => void;
}

export interface UseCookingTimerReturn {
  currentStep: CookingStep | undefined;
  timeRemaining: number; // in seconds
  duration: number; // in seconds
  progressPercent: number; // 0 to 100
  isRunning: boolean;
  isPaused: boolean;
  isFinished: boolean;
  startTimer: () => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  restartStep: () => void;
  addExtraTime: (extraSeconds: number) => void;
  formatTime: (totalSeconds: number) => string;
}

export function useCookingTimer({
  steps,
  currentStepIndex,
  onStepComplete,
  onTimerStart
}: UseCookingTimerProps): UseCookingTimerReturn {
  const currentStep = steps[currentStepIndex];
  const stepDuration = currentStep?.durationSeconds || 0;
  const isTimed = currentStep?.isTimed && stepDuration > 0;

  const [timeRemaining, setTimeRemaining] = useState<number>(stepDuration);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // References for timestamp-based accuracy
  const startTimeRef = useRef<number | null>(null);
  const timeRemainingWhenPausedRef = useRef<number>(stepDuration);
  const hasTriggeredCompleteRef = useRef<boolean>(false);
  const onStepCompleteRef = useRef(onStepComplete);
  const onTimerStartRef = useRef(onTimerStart);

  // Keep latest onStepComplete and onTimerStart references
  useEffect(() => {
    onStepCompleteRef.current = onStepComplete;
  }, [onStepComplete]);

  useEffect(() => {
    onTimerStartRef.current = onTimerStart;
  }, [onTimerStart]);

  // Reset timer whenever step changes
  useEffect(() => {
    const newDuration = currentStep?.durationSeconds || 0;
    setTimeRemaining(newDuration);
    timeRemainingWhenPausedRef.current = newDuration;
    startTimeRef.current = null;
    hasTriggeredCompleteRef.current = false;
    setIsPaused(false);
    setIsFinished(false);

    // If step is timed, start timer automatically for comfortable hands-free cooking
    if (currentStep?.isTimed && newDuration > 0) {
      startTimeRef.current = Date.now();
      setIsRunning(true);
      if (onTimerStartRef.current) {
        onTimerStartRef.current(newDuration);
      }
    } else {
      setIsRunning(false);
    }
  }, [currentStepIndex, steps]);

  // Accurate timestamp tick calculation
  const recalculateRemaining = useCallback(() => {
    if (!isRunning || isPaused || !startTimeRef.current) return;

    const now = Date.now();
    const elapsedSeconds = (now - startTimeRef.current) / 1000;
    const remaining = Math.max(0, timeRemainingWhenPausedRef.current - elapsedSeconds);

    setTimeRemaining(Math.ceil(remaining));

    if (remaining <= 0) {
      setIsRunning(false);
      setIsFinished(true);

      if (!hasTriggeredCompleteRef.current) {
        hasTriggeredCompleteRef.current = true;
        if (onStepCompleteRef.current) {
          onStepCompleteRef.current(currentStepIndex);
        }
      }
    }
  }, [isRunning, isPaused, currentStepIndex]);

  // Main timer loop using 200ms tick for smooth SVG animation and instant responsive updates
  useEffect(() => {
    if (!isRunning || isPaused) return;

    const intervalId = setInterval(() => {
      recalculateRemaining();
    }, 200);

    return () => clearInterval(intervalId);
  }, [isRunning, isPaused, recalculateRemaining]);

  // Visibility change listener to handle background tab throttling
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        recalculateRemaining();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleVisibilityChange);
    };
  }, [recalculateRemaining]);

  const startTimer = useCallback(() => {
    if (!isTimed || isRunning) return;
    startTimeRef.current = Date.now();
    hasTriggeredCompleteRef.current = false;
    setIsRunning(true);
    setIsPaused(false);
    setIsFinished(false);
    if (onTimerStartRef.current) {
      onTimerStartRef.current(timeRemainingWhenPausedRef.current);
    }
  }, [isTimed, isRunning]);

  const pauseTimer = useCallback(() => {
    if (!isRunning || isPaused) return;
    // Calculate and snapshot current exact remaining seconds before pausing
    if (startTimeRef.current) {
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      const remaining = Math.max(0, timeRemainingWhenPausedRef.current - elapsed);
      timeRemainingWhenPausedRef.current = remaining;
      setTimeRemaining(Math.ceil(remaining));
    }
    setIsPaused(true);
  }, [isRunning, isPaused]);

  const resumeTimer = useCallback(() => {
    if (!isRunning || !isPaused) return;
    startTimeRef.current = Date.now();
    setIsPaused(false);
  }, [isRunning, isPaused]);

  const restartStep = useCallback(() => {
    setTimeRemaining(stepDuration);
    timeRemainingWhenPausedRef.current = stepDuration;
    hasTriggeredCompleteRef.current = false;
    setIsPaused(false);
    setIsFinished(false);

    if (isTimed) {
      startTimeRef.current = Date.now();
      setIsRunning(true);
    } else {
      startTimeRef.current = null;
      setIsRunning(false);
    }
  }, [stepDuration, isTimed]);

  const addExtraTime = useCallback(
    (extraSeconds: number) => {
      if (!isTimed) return;
      const currentSnap = timeRemainingWhenPausedRef.current;
      const newRemaining = currentSnap + extraSeconds;
      timeRemainingWhenPausedRef.current = newRemaining;
      setTimeRemaining(Math.ceil(newRemaining));
      startTimeRef.current = Date.now();
      hasTriggeredCompleteRef.current = false;
      setIsFinished(false);
      setIsRunning(true);
      setIsPaused(false);
    },
    [isTimed]
  );

  // Compute progress percentage: 0% to 100%
  const progressPercent =
    stepDuration > 0
      ? Math.min(100, Math.max(0, ((stepDuration - timeRemaining) / stepDuration) * 100))
      : 0;

  // Format seconds into mm:ss
  const formatTime = (totalSec: number): string => {
    const mins = Math.floor(Math.max(0, totalSec) / 60);
    const secs = Math.floor(Math.max(0, totalSec) % 60);
    const padMins = String(mins).padStart(2, '0');
    const padSecs = String(secs).padStart(2, '0');
    return `${padMins}:${padSecs}`;
  };

  return {
    currentStep,
    timeRemaining,
    duration: stepDuration,
    progressPercent,
    isRunning,
    isPaused,
    isFinished,
    startTimer,
    pauseTimer,
    resumeTimer,
    restartStep,
    addExtraTime,
    formatTime
  };
}
