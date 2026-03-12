const { test, expect } = require('@playwright/test');

test('SauceDemo - product listing page is displayed correctly', async ({ page }) => {
  
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  
  await expect(page).toHaveURL(/inventory.html/);

  
  const productList = page.locator('.inventory_list');
  await expect(productList).toBeVisible();

  
  const products = page.locator('.inventory_item');
  await expect(products).toHaveCount(6);

  
  await expect(page.locator('.inventory_item_name').first()).toBeVisible();
  await expect(page.locator('.inventory_item_price').first()).toBeVisible();
});
