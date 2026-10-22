
import type {
  AuthTokens,
  LoginRequest,
  RegisterRequest,
} from '../types/auth';

const AUTH_URL = '/auth';

async function request(
  path: string,
  options: RequestInit = {}
): Promise<Response> {
  const response = await fetch(`${AUTH_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(
      `İşlem başarısız. HTTP kodu: ${response.status}`
    );
  }

  return response;
}

function parseTokens(data: unknown): AuthTokens {
  if (typeof data !== 'object' || data === null) {
    throw new Error('Token yanıtı geçersiz.');
  }

  if (
    !('accessToken' in data) ||
    typeof data.accessToken !== 'string' ||
    !('refreshToken' in data) ||
    typeof data.refreshToken !== 'string'
  ) {
    throw new Error(
      'AUTH yanıtında accessToken veya refreshToken bulunamadı.'
    );
  }

  return {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  };
}

export async function login(
  input: LoginRequest
): Promise<AuthTokens> {
  const response = await request('/login', {
    method: 'POST',
    body: JSON.stringify(input),
  });

  return parseTokens(await response.json());
}

export async function register(
  input: RegisterRequest
): Promise<void> {
  await request('/register', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function refreshTokens(
  refreshToken: string
): Promise<AuthTokens> {
  const response = await request('/refresh', {
    method: 'POST',
    body: JSON.stringify({ refreshToken }),
  });

  return parseTokens(await response.json());
}

export async function logout(
  refreshToken: string
): Promise<void> {
  await request('/logout', {
    method: 'POST',
    body: JSON.stringify({ refreshToken }),
  });
}

export async function checkMe(
  accessToken: string
): Promise<void> {
  await request('/me', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}
