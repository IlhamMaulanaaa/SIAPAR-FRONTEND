import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { clearToken, getToken, setToken } from '../../lib/http';
import { api } from '../../services/api';

const USER_KEY = 'siapar_user';
const AuthContext = createContext(null);

function readStoredUser() {
  const value = localStorage.getItem(USER_KEY);
  if (!value) return null;

  try {
    return JSON.parse(value);
  } catch {
    localStorage.removeItem(USER_KEY);
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() =>
    getToken() ? readStoredUser() : null,
  );

  useEffect(() => {
    const handleUnauthorized = () => {
      localStorage.removeItem(USER_KEY);
      setUser(null);
    };

    window.addEventListener('siapar:unauthorized', handleUnauthorized);
    return () =>
      window.removeEventListener('siapar:unauthorized', handleUnauthorized);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user && getToken()),
      async login(email, password) {
        const response = await api.auth.login({ email, password });
        const currentUser = {
          id: response.id,
          email: response.email,
          nama: response.nama,
          role: response.role,
        };

        setToken(response.token);
        localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
        setUser(currentUser);
      },
      logout() {
        clearToken();
        localStorage.removeItem(USER_KEY);
        setUser(null);
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider.');
  }
  return context;
}
