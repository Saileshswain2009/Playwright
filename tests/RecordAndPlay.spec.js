import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/angularpractice/');
  await page.getByRole('link', { name: 'Shop' }).click();
  await page.locator('app-card').filter({ hasText: 'iphone X $24.99 Lorem ipsum' }).getByRole('button').click();
  await page.locator('app-card').filter({ hasText: 'Samsung Note 8 $24.99 Lorem' }).getByRole('button').click();
  await page.locator('app-card').filter({ hasText: 'Nokia Edge $24.99 Lorem ipsum' }).getByRole('button').click();
  await page.getByRole('link', { name: 'Category 1' }).click();
  await page.getByRole('link', { name: 'Shop' }).click();
  await page.locator('app-card').filter({ hasText: 'Nokia Edge $24.99 Lorem ipsum' }).getByRole('button').click();
  await page.locator('app-card').filter({ hasText: 'Blackberry $24.99 Lorem ipsum' }).getByRole('button').click();
  await page.getByText('Checkout ( 2 ) (current)').click();
  await page.getByRole('row', { name: 'Blackberry by Sim cart Status' }).getByRole('button').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).click();
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).fill('I');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).fill('');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).fill('A');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).fill('');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).fill('E');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).fill('');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).fill('S');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).fill('Sw');
  await page.getByText('Switzerland').click();
  //await page.getByText('Switzerland').click();
  await page.getByText('I agree with the term &').click();
  await page.getByRole('button', { name: 'Purchase' }).click();
  await page.getByText('× Success! Thank you! Your').click();
  await expect(page.getByText('× Success! Thank you! Your')).toBeVisible();
  await page.getByText('Please choose your delivery').click();
  await expect(page.locator('app-checkout')).toContainText('Please choose your delivery location. Then click on purchase button');
  await page.getByText('× Success! Thank you! Your').click();
  await page.getByText('Please choose your delivery').click();
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).click();
  await expect(page.getByRole('textbox', { name: 'Please choose your delivery' })).toHaveValue('Switzerland');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).click();
  await expect(page.getByRole('textbox', { name: 'Please choose your delivery' })).toHaveValue('Switzerland');
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).click();
  await expect(page.getByRole('textbox', { name: 'Please choose your delivery' })).toHaveValue('Switzerland');
  await expect(page.getByRole('textbox', { name: 'Please choose your delivery' })).toHaveValue('Switzerland');
  await expect(page.locator('app-checkout')).toMatchAriaSnapshot(`
    - text: Please choose your delivery location. Then click on purchase button
    - textbox "Please choose your delivery location. Then click on purchase button"
    - checkbox "I agree with the term & Conditions " [checked]
    - text: I agree with the term & Conditions 
    - button "Purchase"
    `);
});