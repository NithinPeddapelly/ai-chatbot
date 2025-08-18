import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { nhost } from '../lib/nhost'
import type { User } from '@nhost/nhost-js'

interface AuthContextType {
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let resolved = false;
    const unsubscribe = nhost.auth.onAuthStateChanged((_, session) => {
      if (session?.user) {
        setUser(session.user);
      } else {
        setUser(null);
      }
      if (!resolved) {
        setLoading(false);
        resolved = true;
      }
    });
    // Always check session validity on mount
    const session = nhost.auth.getSession();
    if (session?.user) {
      setUser(session.user);
      setLoading(false);
      resolved = true;
    }
    // If no session, wait for auth state event
    return () => unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    const { error } = await nhost.auth.signIn({ email, password });
    if (error) {
      setLoading(false);
      throw new Error(error.message);
    }
    const newSession = nhost.auth.getSession();
    if (newSession?.user) {
      setUser(newSession.user);
    } else {
      setUser(null);
    }
    setLoading(false);
  };

  const signUp = async (email: string, password: string) => {
    setLoading(true);
    const { error } = await nhost.auth.signUp({ email, password });
    if (error) {
      setLoading(false);
      throw new Error(error.message);
    }
    const newSession = nhost.auth.getSession();
    if (newSession?.user) {
      setUser(newSession.user);
    } else {
      setUser(null);
    }
    setLoading(false);
  };

  const signOut = async () => {
    setLoading(true);
    const { error } = await nhost.auth.signOut();
    if (error) {
      setLoading(false);
      throw new Error(error.message);
    }
    setUser(null);
    setLoading(false);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
