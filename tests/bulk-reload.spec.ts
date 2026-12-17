
import { test, expect } from '@playwright/test';

test('Bulk reload should process a valid CSV file', async ({ page }) => {

  // Login
  await page.goto('/');

  await page.getByLabel(/mobile/i).fill('0791234567');
  await page.getByLabel(/password/i).fill('Kite@123');

  await page.getByRole('button', { name: /log in/i }).click();

  await expect(page.getByText('Asha Fernando')).toBeVisible();

  // Open Bulk Reload page
  await page.getByRole('link', { name: /bulk reload/i }).click();

  // Upload valid CSV file
  const csvContent = 'recipient,amount\n0797654321,50';

  await page.locator('#bulk-file').setInputFiles({
    name: 'valid-bulk.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from(csvContent)
  });

  // Verify CSV preview
  await expect(page.locator('#bulk-preview')).toBeVisible();
  await expect(page.locator('[data-testid="bulk-valid"]')).toHaveText('1');
  await expect(page.locator('[data-testid="bulk-invalid"]')).toHaveText('0');

  // Process valid rows
  await page.locator('#bulk-process').click();

  // Verify processing result
  await expect(page.locator('#bulk-message'))
    .toContainText('Bulk reload finished: 1 successful, 0 failed.');

});
