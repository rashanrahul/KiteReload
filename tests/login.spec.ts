
import { test, expect } from '@playwright/test';

test('Verify customer can login with valid credentials', async ({ page }) => {
  await page.goto('/');

  await page.getByLabel(/mobile/i).fill('0791234567');
  await page.getByLabel(/password/i).fill('Kite@123');

  await page.getByRole('button', { name: /login/i }).click();

  await expect(page.getByText('Asha Fernando')).toBeVisible();
});
