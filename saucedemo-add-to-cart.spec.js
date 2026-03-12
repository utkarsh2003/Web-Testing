const { test, expect } = require('@playwright/test');

test('SauceDemo - user can add product to cart', async ({ page }) => {
  
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  
  await expect(page).toHaveURL(/inventory.html/);

  
  const addToCartButton = page.locator('.inventory_item').first()
    .locator('button');

  await addToCartButton.click();

  
  const cartBadge = page.locator('.shopping_cart_badge');
  await expect(cartBadge).toHaveText('1');

  
  await page.click('.shopping_cart_link');

  
  const cartItem = page.locator('.cart_item');
  await expect(cartItem).toHaveCount(1);
  await expect(cartItem.locator('.inventory_item_name')).toBeVisible();
});
