
import { test, expect } from '@playwright/test';

test.describe('KiteReload - Reload Validation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
    // Login with valid customer credentials
    await page.getByLabel(/mobile/i).fill('0791234567');
    await page.getByLabel(/password/i).fill('Kite@123');
    await page.getByRole('button', { name: /log in/i }).click();

    await expect(page.getByText('Asha Fernando')).toBeVisible();
  });

  test('Verify invalid recipient number validation', async ({ page }) => {
    await page.getByRole('link', { name: 'Reload', exact: true }).click();

    await page.getByLabel(/recipient/i).fill('0712345678');
    await page.getByLabel(/amount/i).fill('500');

    await page.getByRole('button', { name: /continue/i }).click();

    await expect(
      page.getByText(/valid kite mobile number/i)
    ).toBeVisible();
  });

  test('Verify invalid reload amount validation', async ({ page }) => {
    await page.getByRole('link', { name: 'Reload', exact: true }).click();

    await page.getByLabel(/recipient/i).fill('0791234567');
    await page.getByLabel(/amount/i).fill('20');

    await page.getByRole('button', { name: /continue/i }).click();

    await expect(
      page.getByText(/whole amount from rs\. 50 to rs\. 5,000/i)
    ).toBeVisible();
  });

});
