import { test, expect } from '@playwright/test';


test('test', async ({ page }) => {
  await page.goto('https://test.compliance-hub.trustage.com/');
  await page.getByRole('textbox', { name: 'Email address' }).fill('Malika.pk@trustage.com');
  await page.getByRole('textbox', { name: 'Email address' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('Mallika@123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await page.getByRole('button', { name: 'Maliika PK' }).click();
  await page.getByText('Logout').first().click();
});