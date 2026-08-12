import { useMemo } from 'react';
import { useStore } from './useStore.js';
import { channelScores, totalScore, answeredCount, isComplete } from '@/lib/scoring.js';

/** Derived assessment state. Memoised so the console doesn't recompute on every keystroke. */
export function useScores() {
  const { state } = useStore();
  return useMemo(() => {
    const channels = channelScores(state.answers);
    return {
      channels,
      total: totalScore(channels),
      answered: answeredCount(state.answers),
      complete: isComplete(state.answers),
    };
  }, [state.answers]);
}
