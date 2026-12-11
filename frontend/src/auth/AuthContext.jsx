import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { apiRequest, clearToken, getToken, saveToken } from '../lib/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  const refreshUser = useCallback(async () => {
    setAuthError('');
    try {
      const currentUser = await apiRequest('/api/auth/me');
      setUser(currentUser);
      return currentUser;
    } catch (error) {
      if (error.status === 401) clearToken();
      setUser(null);
      setAuthError(error.message);
      throw error;
    }
  }, []);

  useEffect(() => {
    let active = true;
    if (!getToken()) {
      setIsLoading(false);
      return () => {
        active = false;
      };
    }

    apiRequest('/api/auth/me')
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch((error) => {
        if (error.status === 401) clearToken();
        if (active) {
          setUser(null);
          setAuthError(error.message);
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback(async ({ email, password, rememberMe }) => {
    const result = await apiRequest('/api/auth/login', {
      method: 'POST',
      auth: false,
      body: JSON.stringify({ email, password, rememberMe }),
    });
    saveToken(result.token, rememberMe);
    try {
      const currentUser = await refreshUser();
      return currentUser;
    } catch (error) {
      clearToken();
      throw error;
    }
  }, [refreshUser]);

  const signOut = useCallback(() => {
    clearToken();
    setUser(null);
    setAuthError('');
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, authError, refreshUser, signIn, signOut }),
    [user, isLoading, authError, refreshUser, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider.');
  return value;
}
