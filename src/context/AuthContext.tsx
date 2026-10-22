
import { useState, type ReactNode } from 'react';

import {
  login as loginRequest,
  logout as logoutRequest,
  refreshTokens,
  checkMe,
} from '../services/authService';

import type { AuthTokens } from '../types/auth';
import { AuthContext } from './authContextValue';
import type { Session } from './authContextValue';

// JWT içindeki rolleri sadece arayüzde göstermek için okuyoruz.
// Gerçek yetkilendirmeyi backend yapmalıdır.
function readDisplayRoles(accessToken: string): string[] {
  try {
    const payloadPart = accessToken.split('.')[1];

    if (!payloadPart) {
      return [];
    }

    const base64 = payloadPart
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const payload: unknown = JSON.parse(atob(base64));

    if (typeof payload !== 'object' || payload === null) {
      return [];
    }

    if (!('role' in payload)) {
      return [];
    }

    const roles = payload.role;

    if (typeof roles === 'string') {
      return [roles];
    }

    if (Array.isArray(roles)) {
      return roles.filter(
        (role): role is string => typeof role === 'string'
      );
    }

    return [];
  } catch {
    return [];
  }
}

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [session, setSession] = useState<Session | null>(null);

  // Kullanıcı girişi
  async function signIn(email: string, password: string) {
    const tokens: AuthTokens = await loginRequest({
      email,
      password,
    });

    // Access Token'ı AUTH backend'ine doğrulatıyoruz.
    await checkMe(tokens.accessToken);

    setSession({
      tokens,
      user: {
        email,
        roles: readDisplayRoles(tokens.accessToken),
      },
    });
  }

  // Refresh Token ile oturumu yenileme
  async function renewSession() {
    if (!session) {
      throw new Error('Aktif oturum bulunamadı.');
    }

    try {
      const newTokens = await refreshTokens(
        session.tokens.refreshToken
      );

      // Yeni Access Token geçerli mi?
      await checkMe(newTokens.accessToken);

      setSession({
        tokens: newTokens,
        user: {
          ...session.user,
          roles: readDisplayRoles(newTokens.accessToken),
        },
      });
    } catch {
      setSession(null);

      throw new Error(
        'Oturum yenilenemedi. Yeniden giriş yapmalısın.'
      );
    }
  }

  // AUTH sunucusunda Access Token doğrulama
  async function verifySession() {
    if (!session) {
      throw new Error('Önce giriş yapmalısın.');
    }

    await checkMe(session.tokens.accessToken);
  }

  // Kullanıcı çıkışı
  async function signOut() {
    const refreshToken = session?.tokens.refreshToken;

    try {
      if (refreshToken) {
        await logoutRequest(refreshToken);
      }
    } finally {
      // Ağ hatası olsa da React tarafındaki oturumu temizle.
      setSession(null);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user: session?.user ?? null,
        accessToken: session?.tokens.accessToken ?? null,
        signIn,
        signOut,
        renewSession,
        verifySession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
