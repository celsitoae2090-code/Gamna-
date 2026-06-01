'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
  isLoggedIn: boolean;
  username: string | null;
  login: (user: string, pass: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const savedLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const savedUser = localStorage.getItem('username');
    if (savedLoggedIn) {
      setIsLoggedIn(true);
      setUsername(savedUser);
    }
  }, []);

  const login = (user: string, pass: string): boolean => {
    const normalizedUser = user.trim().toLowerCase();
    // Accept "user" or "user@..." with password "user"
    if ((normalizedUser === 'user' || normalizedUser.split('@')[0] === 'user') && pass === 'user') {
      setIsLoggedIn(true);
      setUsername(user);
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('username', user);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUsername(null);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
