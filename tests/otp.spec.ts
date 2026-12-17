
import { test, expect, Page } from '@playwright/test';

async function openOtpWindow(page: Page) {
  // Login
  await page.goto('/');

  await page.getByLabel(/mobile/i).fill('0791234567');
  await page.getByLabel(/password/i).fill('Kite@123');

  await page.getByRole('button', { name: /log in/i }).click();

  await expect(page.getByText('Asha Fernando')).toBeVisible();

  // Open Reload page
  await page.getByRole('link', { name: 'Reload', exact: true }).click();

  // Enter reload details
  await page.getByLabel(/recipient/i).fill('0791234567');
  await page.getByLabel(/amount/i).fill('2000');

  await page.getByRole('button', { name: /continue/i }).click();

  // Confirm reload
  await page.getByRole('button', { name: /confirm/i }).click();

  // Verify OTP form is visible
  await expect(page.locator('#otp-form')).toBeVisible();
}

test.describe('KiteReload OTP Automation', () => {

  test('OTP form should be displayed for reload of Rs. 2000', async ({ page }) => {
    await openOtpWindow(page);

    await expect(page.locator('#otp-code')).toBeVisible();
    await expect(page.locator('#otp-resend')).toBeVisible();
    await expect(page.locator('#otp-cancel')).toBeVisible();
  });

  test('Verify OTP validation with fewer than 6 digits', async ({ page }) => {
    await openOtpWindow(page);

    await page.locator('#otp-code').fill('123');

    await page.locator('#otp-form button[type="submit"]').click();

    await expect(page.locator('#otp-code-error'))
      .toHaveText('Enter the 6-digit code.');
  });

  test('Verify incorrect OTP validation', async ({ page }) => {
    await openOtpWindow(page);

    await page.locator('#otp-code').fill('000000');

    await page.locator('#otp-form button[type="submit"]').click();

    await expect(page.locator('#otp-code-error'))
      .toHaveText('Incorrect code. Try again.');
  });

  test('Verify OTP cancellation', async ({ page }) => {
    await openOtpWindow(page);

    await page.locator('#otp-cancel').click();

    await expect(page.locator('#otp-form')).not.toBeVisible();
  });

});
