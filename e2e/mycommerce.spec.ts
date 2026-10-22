
import {
  test,
  expect,
} from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // Backend çalışmasa bile ürün isteğine
  // kontrollü bir cevap veriyoruz.
  await page.route('**/api/products', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          id: 1,
          name: 'E2E Test Mouse',
          price: 750,
          stock: 20,
        },
      ]),
    });
  });
});

test('ana sayfa ürünleri gösterir', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByText('E2E Test Mouse')
  ).toBeVisible();
});

test('giriş yapmayan kullanıcı Admin paneline giremez', async ({
  page,
}) => {
  await page.goto('/admin');

  await expect(page).toHaveURL(/\/login\/?$/);
});

test('bilinmeyen adres 404 sayfasını gösterir', async ({
  page,
}) => {
  await page.goto('/olmayan-bir-sayfa');

  await expect(
    page.getByText('Sayfa bulunamadı.')
  ).toBeVisible();
});
