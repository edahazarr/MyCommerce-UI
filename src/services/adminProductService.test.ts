
import {
  afterEach,
  describe,
  expect,
  test,
  vi,
} from 'vitest';

import {
  createProduct,
  updateProduct,
  deleteProduct,
} from './adminProductService';

describe('Admin Product Service testleri', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('ürün eklerken POST ve JWT gönderir', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 201,
    });

    vi.stubGlobal('fetch', fetchMock);

    const product = {
      name: 'Mouse',
      price: 750,
      stock: 20,
    };

    await createProduct(product, 'test-jwt-token');

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/products',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          Authorization: 'Bearer test-jwt-token',
          'Content-Type': 'application/json',
        }),
        body: JSON.stringify(product),
      })
    );
  });

  test('ürün güncellerken PUT kullanır', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 204,
    });

    vi.stubGlobal('fetch', fetchMock);

    const product = {
      name: 'Mouse Pro',
      price: 950,
      stock: 15,
    };

    await updateProduct(
      5,
      product,
      'test-jwt-token'
    );

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/products/5',
      expect.objectContaining({
        method: 'PUT',
        body: JSON.stringify(product),
      })
    );
  });

  test('ürün silerken DELETE kullanır', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 204,
    });

    vi.stubGlobal('fetch', fetchMock);

    await deleteProduct(
      5,
      'test-jwt-token'
    );

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/products/5',
      expect.objectContaining({
        method: 'DELETE',
      })
    );
  });

  test('401 hatasını kullanıcıya bildirir', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
    });

    vi.stubGlobal('fetch', fetchMock);

    await expect(
      createProduct(
        { name: 'Mouse', price: 750, stock: 20 },
        'expired-token'
      )
    ).rejects.toThrow('Oturum süren dolmuş');
  });

  test('403 hatasını kullanıcıya bildirir', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 403,
    });

    vi.stubGlobal('fetch', fetchMock);

    await expect(
      deleteProduct(5, 'customer-token')
    ).rejects.toThrow('Admin yetkisine');
  });
});
