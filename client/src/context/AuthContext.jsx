import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api, { clearSession, getErrorMessage, getToken, saveSession, storeUser } from '../api/axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => getToken());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const stored = getToken();
    if (!stored) {
      setLoading(false);
      return undefined;
    }
    api
      .get('/auth/me')
      .then((res) => {
        if (cancelled) return;
        setUser(res.data.user);
        setToken(stored);
        storeUser(res.data.user);
      })
      .catch(() => {
        if (cancelled) return;
        clearSession();
        setUser(null);
        setToken(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const persist = (nextUser, nextToken, remember) => {
    setUser(nextUser);
    setToken(nextToken);
    saveSession(nextUser, nextToken, remember);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      async login(payload) {
        const remember = payload.remember !== false;
        const res = await api.post('/auth/login', { ...payload, remember });
        persist(res.data.user, res.data.token, remember);
        return res.data.user;
      },
      async register(payload) {
        const res = await api.post('/auth/register', { ...payload, remember: true });
        persist(res.data.user, res.data.token, true);
        return res.data.user;
      },
      logout() {
        clearSession();
        setUser(null);
        setToken(null);
      },
      updateUser(next) {
        setUser(next);
        storeUser(next);
      },
      getErrorMessage,
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
