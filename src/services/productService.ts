
import type { Product } from '../types/product';

export async function getProducts(): Promise<Product[]> {
  const response = await fetch('/api/products');

  if (!response.ok) {
    throw new Error(
      `Ürünler getirilemedi. HTTP: ${response.status}`
    );
  }

  const json: unknown = await response.json();

  let products: unknown;

  if (Array.isArray(json)) {
    products = json;
  } else if (
    typeof json === 'object' &&
    json !== null &&
    'items' in json
  ) {
    products = json.items;
  } else {
    throw new Error(
      'API yanıtının ürün listesi biçimi bilinmiyor.'
    );
  }

  if (!Array.isArray(products)) {
    throw new Error('Ürün listesi bir dizi değil.');
  }

  const isProduct = (item: unknown): item is Product => {
    if (typeof item !== 'object' || item === null) {
      return false;
    }

    return (
      'id' in item &&
      (typeof item.id === 'number' ||
        typeof item.id === 'string') &&
      'name' in item &&
      typeof item.name === 'string' &&
      'price' in item &&
      typeof item.price === 'number' &&
      Number.isFinite(item.price) &&
      'stock' in item &&
      typeof item.stock === 'number' &&
      Number.isFinite(item.stock)
    );
  };

  if (!products.every(isProduct)) {
    throw new Error(
      'API ürün alanları beklenen yapıyla uyuşmuyor.'
    );
  }

  return products;
}
