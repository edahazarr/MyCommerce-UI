
import {
  afterEach,
  describe,
  expect,
  test,
  vi,
} from 'vitest';

import { getProducts } from './productService';

describe('Product Service testleri', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('API ürün listesini doğru getirir', async () => {
    // Arrange: Sahte API cevabı
    const mockProducts = [
      {
        id: 1,
        name: 'Laptop',
        price: 25000,
        stock: 5,
      },
    ];

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockProducts,
    });

    vi.stubGlobal('fetch', fetchMock);

    // Act: Fonksiyonu çalıştır
    const products = await getProducts();

    // Assert: Sonucu kontrol et
    expect(products).toHaveLength(1);
    expect(products[0].name).toBe('Laptop');
    expect(products[0].price).toBe(25000);

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/products'
    );
  });

  test('API başarısız yanıt verirse hata fırlatır', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    });

    vi.stubGlobal('fetch', fetchMock);

    await expect(getProducts()).rejects.toThrow(
      'Ürünler getirilemedi'
    );
  });

  test('API geçersiz veri döndürürse hata fırlatır', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        unexpected: 'data',
      }),
    });

    vi.stubGlobal('fetch', fetchMock);

    await expect(getProducts()).rejects.toThrow(
      'API yanıtının ürün listesi biçimi bilinmiyor.'
    );
  });
});
