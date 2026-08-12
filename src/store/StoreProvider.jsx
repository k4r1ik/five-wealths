import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { StoreContext } from './context.js';
import { reducer } from './reducer.js';
import { INITIAL_STATE } from './initialState.js';
import { storage } from '@/lib/storage.js';

const STORE_KEY = 'state';
const SAVE_DEBOUNCE_MS = 500;

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);
  const [status, setStatus] = useState('loading');
  const hydrated = useRef(false);
  const timer = useRef(null);

  // Load once on mount.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const saved = await storage.get(STORE_KEY);
      if (cancelled) return;
      if (saved) dispatch({ type: 'HYDRATE', payload: saved });
      hydrated.current = true;
      setStatus(storage.isPersistent ? 'idle' : 'ephemeral');
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist on change, debounced so typing doesn't thrash the write.
  useEffect(() => {
    if (!hydrated.current || !storage.isPersistent) return undefined;
    setStatus('saving');
    clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      const ok = await storage.set(STORE_KEY, state);
      setStatus(ok ? 'saved' : 'error');
    }, SAVE_DEBOUNCE_MS);
    return () => clearTimeout(timer.current);
  }, [state]);

  const reset = useCallback(async () => {
    await storage.remove(STORE_KEY);
    dispatch({ type: 'RESET_ALL' });
  }, []);

  const value = useMemo(() => ({ state, dispatch, status, reset }), [state, status, reset]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
