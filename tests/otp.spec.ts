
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

  await expect(page.locator('#otp-form')).toBeVisible();
}

async function getLatestOtp(page: Page) {
  const phonePage = await page.context().newPage();

  await phonePage.goto('/phone.html');

  const messages = phonePage.locator('#messages li');
  const message = messages.filter({ hasText: 'To 0791234567' }).last();

  await expect(message).toContainText(/your code is \d{6}/i);

  const text = await message.innerText();
  const otp = text.match(/your code is (\d{6})/i)?.[1];

  await phonePage.close();

  if (!otp) {
    throw new Error('OTP not found on Demo Phone.');
  }

  return otp;
}

test.describe('KiteReload OTP Automation', () => {

  test('Successful OTP Verification', async ({ page }) => {
    await openOtpWindow(page);

    const otp = await getLatestOtp(page);

    await page.locator('#otp-code').fill(otp);
    await page.locator('#otp-form button[type="submit"]').click();

    await expect(page.getByText('Reload successful.')).toBeVisible();
  });

  test('Incorrect OTP Validation', async ({ page }) => {
    await openOtpWindow(page);

    const validOtp = await getLatestOtp(page);
    const wrongOtp = validOtp === '000000' ? '000001' : '000000';

    await page.locator('#otp-code').fill(wrongOtp);
    await page.locator('#otp-form button[type="submit"]').click();

    await expect(page.locator('#otp-code-error'))
      .toHaveText('Incorrect code. Try again.');
  });

});
