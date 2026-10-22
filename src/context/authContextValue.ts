
import { createContext } from 'react';
import type { AuthTokens, UserInfo } from '../types/auth';

export interface Session {
  tokens: AuthTokens;
  user: UserInfo;
}

export interface AuthContextValue {
  user: UserInfo | null;
  accessToken: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  renewSession: () => Promise<void>;
  verifySession: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
