
import { test, expect } from '@playwright/test';

test('Transaction history should display previous transactions', async ({ page }) => {

  // Login
  await page.goto('/');

  await page.getByLabel(/mobile/i).fill('0791234567');
  await page.getByLabel(/password/i).fill('Kite@123');

  await page.getByRole('button', { name: /log in/i }).click();

  await expect(page.getByText('Asha Fernando')).toBeVisible();

  // Open History page
  await page.getByRole('link', { name: 'History', exact: true }).click();

  // Verify history page
  await expect(page.locator('#view-history')).toBeVisible();

  // Verify transaction records
  await expect(page.locator('#history-rows tr')).toHaveCount(5);

  // Verify transaction details
  await expect(page.locator('#history-rows'))
    .toContainText('0791234567');

  await expect(page.locator('#history-rows'))
    .toContainText('Success');

  // Verify pagination
  await expect(page.getByTestId('page-info'))
    .toContainText('Page 1 of 3');

});
