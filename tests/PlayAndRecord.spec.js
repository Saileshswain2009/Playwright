import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/angularpractice/');
  await page.locator('form input[name="name"]').click();
  await page.locator('form input[name="name"]').click();
  await page.locator('form input[name="name"]').click();
  await page.locator('input[name="email"]').click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password' }).fill('o');
  await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password' }).fill('oMMSAIRAM%');
  await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password' }).fill('oMMSAIRAM%tyu');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByText('Email is required').click();
  await page.locator('input[name="email"]').click();
  await page.locator('input[name="email"]').fill('saileshswain@');
  await page.locator('input[name="email"]').click();
  await page.locator('input[name="email"]').click();
  await page.locator('input[name="email"]').fill('saileshswain@gmail.com');
  await page.getByRole('heading', { name: 'Protractor Tutorial' }).click();
  await page.getByRole('heading', { name: 'Protractor Tutorial' }).click();
  await expect(page.locator('h1')).toMatchAriaSnapshot(`- heading "Protractor Tutorial" [level=1]`);
  await expect(page.locator('h1')).toContainText('Protractor Tutorial');
});