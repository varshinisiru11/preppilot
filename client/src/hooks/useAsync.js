import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { getErrorMessage } from '../api/axios';
import { useRefresh } from '../context/RefreshContext';

/** Runs an async loader, reloading when `deps` change or another part of the app mutates data. */
export function useAsync(loader, deps = []) {
  const { version } = useRefresh();
  const loaderRef = useRef(loader);
  loaderRef.current = loader;
  const depKey = JSON.stringify(deps);
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [tick, setTick] = useState(0);
  const lastKey = useRef(null);
  const loaded = useRef(false);

  const refetch = useCallback(() => {
    loaded.current = false;
    setTick((value) => value + 1);
  }, []);

  useEffect(() => {
    if (lastKey.current !== depKey) {
      lastKey.current = depKey;
      loaded.current = false;
    }
    let cancelled = false;
    const controller = new AbortController();
    if (!loaded.current)
      setState((current) => ({ ...current, loading: true, error: null }));
    Promise.resolve(loaderRef.current(controller.signal))
      .then((data) => {
        if (cancelled) return;
        loaded.current = true;
        setState({ data, loading: false, error: null });
      })
      .catch((error) => {
        if (cancelled || axios.isCancel(error)) return;
        setState((current) => ({
          ...current,
          loading: false,
          error: getErrorMessage(error),
        }));
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [depKey, tick, version]);

  return {
    ...state,
    refetch,
    setData: (data) => setState((current) => ({ ...current, data })),
  };
}
