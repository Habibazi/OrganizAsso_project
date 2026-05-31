import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as userService from '../api/userService.jsx';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      try {
        if (localStorage.getItem('organizasso_token')) {
          const data = await userService.getMe();
          setUser(data.user);
        }
      } catch {
        localStorage.removeItem('organizasso_token');
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    restoreSession();
  }, []);

  async function signIn(email, password) {
    const data = await userService.login({ email, password });
    setUser(data.user);
    return data;
  }

  async function signUp(payload) {
    return userService.signup(payload);
  }

  async function signOut() {
    await userService.logout();
    setUser(null);
  }

  async function refreshUser() {
    const data = await userService.getMe();
    setUser(data.user);
  }

  const value = useMemo(() => ({ user, loading, signIn, signUp, signOut, refreshUser }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth doit être utilisé dans AuthProvider');
  return context;
}
