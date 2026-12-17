
import { test, expect } from '@playwright/test';

test('Verify customer can login with valid credentials', async ({ page }) => {
  await page.goto('/');

  await page.getByLabel(/mobile/i).fill('0791234567');
  await page.getByLabel(/password/i).fill('Kite@123');

  await page.getByRole('button', { name: /log in/i }).click();

  await expect(page.getByText('Asha Fernando')).toBeVisible();
});


test.describe('KiteReload Login Tests', () => {

  test('Verify login with empty mobile number', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel(/password/i).fill('Kite@123');
    await page.getByRole('button', { name: /log in/i }).click();

    await expect(page.getByText('Enter your mobile number.')).toBeVisible();
  });

  test('Verify login with empty password', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel(/mobile/i).fill('0791234567');
    await page.getByRole('button', { name: /log in/i }).click();

    await expect(page.getByText('Enter your password.')).toBeVisible();
  });

  test('Verify login with invalid credentials', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel(/mobile/i).fill('0791234567');
    await page.getByLabel(/password/i).fill('WrongPassword');
    await page.getByRole('button', { name: /log in/i }).click();

    await expect(
      page.getByText('Incorrect mobile number or password.')
    ).toBeVisible();
  });

});

