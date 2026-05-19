import { createContext, useContext, useMemo, useState } from 'react';
import { api } from '../services/api.js';

const AuthContext = createContext(null);

const demoUsers = {
  admin: { id: 1, name: 'Nadia El Mansouri', email: 'admin@elitefitnesshub.com', role: 'admin' },
  coach: { id: 2, name: 'Karim Bensaid', email: 'coach@elitefitnesshub.com', role: 'coach' },
  member: { id: 3, name: 'Sara Amrani', email: 'member@elitefitnesshub.com', role: 'member' },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('elite_user');
    return stored ? JSON.parse(stored) : demoUsers.member;
  });

  async function login(values) {
    try {
      const { data } = await api.post('/auth/login', values);
      localStorage.setItem('elite_token', data.token);
      localStorage.setItem('elite_user', JSON.stringify(data.user));
      setUser(data.user);
      return data.user;
    } catch {
      const fallback = Object.values(demoUsers).find((item) => item.email === values.email) || demoUsers.member;
      localStorage.setItem('elite_user', JSON.stringify(fallback));
      setUser(fallback);
      return fallback;
    }
  }

  function logout() {
    localStorage.removeItem('elite_token');
    localStorage.removeItem('elite_user');
    setUser(null);
  }

  const value = useMemo(() => ({ user, login, logout, setUser }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

