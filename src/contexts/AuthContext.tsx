'use client';

import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';

type AuthProvider = 'gmail' | 'facebook' | null;

interface User {
  id: string;
  email: string;
  name: string;
  provider: AuthProvider;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (provider: AuthProvider) => Promise<void>;
  signOut: () => void;
  syncToCloud: (data: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers: Record<string, { password: string; name: string }> = {
  'demo@gmail.com': { password: 'demo123', name: 'Demo User' },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const signIn = useCallback(async (provider: AuthProvider) => {
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: Date.now().toString(),
      email: provider === 'gmail' ? 'user@gmail.com' : 'user@facebook.com',
      name: provider === 'gmail' ? 'Gmail User' : 'Facebook User',
      provider,
      avatar: provider === 'gmail' ? 'https://via.placeholder.com/150' : 'https://via.placeholder.com/150',
    };

    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
    
    const cloudData = localStorage.getItem('allUserData');
    if (cloudData) {
      await fetch('https://api.example.com/sync', {
        method: 'POST',
        body: JSON.stringify({ userId: mockUser.id, data: cloudData }),
      }).catch(() => {});
    }
    
    setIsLoading(false);
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    localStorage.removeItem('user');
  }, []);

  const syncToCloud = useCallback(async (data: any) => {
    localStorage.setItem('allUserData', JSON.stringify(data));
    
    if (user) {
      try {
        await fetch('https://api.example.com/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: user.id, data }),
        });
      } catch {}
    }
  }, [user]);

  const value = useMemo(() => ({
    user,
    isLoading,
    signIn,
    signOut,
    syncToCloud,
  }), [user, isLoading, signIn, signOut, syncToCloud]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}