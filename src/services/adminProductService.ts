
export interface ProductInput {
  name: string;
  price: number;
  stock: number;
}

async function adminRequest(
  path: string,
  method: 'POST' | 'PUT' | 'DELETE',
  accessToken: string,
  body?: ProductInput
): Promise<void> {
  const response = await fetch(path, {
    method,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  if (response.status === 401) {
    throw new Error(
      'Oturum süren dolmuş. Yeniden giriş yapmalısın.'
    );
  }

  if (response.status === 403) {
    throw new Error(
      'Bu işlem için Admin yetkisine sahip değilsin.'
    );
  }

  if (!response.ok) {
    throw new Error(
      `Ürün işlemi başarısız. HTTP kodu: ${response.status}`
    );
  }
}

export async function createProduct(
  product: ProductInput,
  accessToken: string
): Promise<void> {
  await adminRequest(
    '/api/products',
    'POST',
    accessToken,
    product
  );
}

export async function updateProduct(
  id: number | string,
  product: ProductInput,
  accessToken: string
): Promise<void> {
  await adminRequest(
    `/api/products/${encodeURIComponent(String(id))}`,
    'PUT',
    accessToken,
    product
  );
}

export async function deleteProduct(
  id: number | string,
  accessToken: string
): Promise<void> {
  await adminRequest(
    `/api/products/${encodeURIComponent(String(id))}`,
    'DELETE',
    accessToken
  );
}
