const { test, expect } = require('@playwright/test');

test('SauceDemo - cart displays correct product details', async ({ page }) => {
  
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await expect(page).toHaveURL(/inventory.html/);

  
  const productName = await page.locator('.inventory_item_name').first().innerText();
  const productPrice = await page.locator('.inventory_item_price').first().innerText();

  
  await page.locator('.inventory_item').first().locator('button').click();

  
  await page.click('.shopping_cart_link');

  
  await expect(page).toHaveURL(/cart.html/);

  
  const cartItem = page.locator('.cart_item');
  await expect(cartItem).toHaveCount(1);

  await expect(cartItem.locator('.inventory_item_name')).toHaveText(productName);
  await expect(cartItem.locator('.inventory_item_price')).toHaveText(productPrice);
});
