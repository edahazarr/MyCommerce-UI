
import {
  describe,
  expect,
  test,
  vi,
} from 'vitest';

import {
  render,
  screen,
} from '@testing-library/react';

import {
  MemoryRouter,
  Route,
  Routes,
} from 'react-router';

import AdminRoute from './AdminRoute';

import { AuthContext } from '../context/authContextValue';

import type {
  AuthContextValue,
} from '../context/authContextValue';

import type { UserInfo } from '../types/auth';

// Test için sahte AuthContext oluşturuyoruz.
function createTestContext(
  user: UserInfo | null
): AuthContextValue {
  return {
    user,
    accessToken: null,
    signIn: vi.fn(),
    signOut: vi.fn(),
    renewSession: vi.fn(),
    verifySession: vi.fn(),
  };
}

// AdminRoute'u gerçek router yapısıyla test ediyoruz.
function renderAdminRoute(
  user: UserInfo | null
) {
  return render(
    <AuthContext.Provider
      value={createTestContext(user)}
    >
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route element={<AdminRoute />}>
            <Route
              path="/admin"
              element={<h1>Admin Paneli</h1>}
            />
          </Route>

          <Route
            path="/login"
            element={<h1>Giriş Yap</h1>}
          />

          <Route
            path="/profile"
            element={<h1>Profil Sayfası</h1>}
          />
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  );
}

describe('AdminRoute testleri', () => {
  test('giriş yapılmadıysa Login sayfasına gider', () => {
    renderAdminRoute(null);

    expect(
      screen.getByText('Giriş Yap')
    ).toBeInTheDocument();

    expect(
      screen.queryByText('Admin Paneli')
    ).not.toBeInTheDocument();
  });

  test('Customer kullanıcı Admin panelini açamaz', () => {
    renderAdminRoute({
      email: 'customer@example.com',
      roles: ['Customer'],
    });

    expect(
      screen.getByText('Profil Sayfası')
    ).toBeInTheDocument();

    expect(
      screen.queryByText('Admin Paneli')
    ).not.toBeInTheDocument();
  });

  test('Admin kullanıcı paneli açabilir', () => {
    renderAdminRoute({
      email: 'admin@example.com',
      roles: ['Admin'],
    });

    expect(
      screen.getByText('Admin Paneli')
    ).toBeInTheDocument();
  });
});
