import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test.describe('Module 4: Shopping Cart Operations', () => {
  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    await productsPage.blockDisruptiveAds();
  });

  test('TC_CART_001: Add product to cart and verify in cart table', async () => {
    await productsPage.navigate('/products');
    await productsPage.addFirstProductToCart();

    // Verify confirmation modal
    await expect(productsPage.addedModal).toBeVisible();
    await productsPage.viewCartModalLink.click();

    // Verify item is present in cart
    await expect(cartPage.cartTable).toBeVisible();
    const count = await cartPage.getItemCount();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('TC_CART_002: Verify configured product quantity is reflected in cart', async () => {
    await productsPage.navigate('/product_details/1');

    // Update quantity to 4
    await productsPage.quantityInput.fill('4');
    await productsPage.addToCartButton.click();

    // View cart
    await productsPage.viewCartModalLink.click();
    await expect(cartPage.cartTable).toBeVisible();

    // Assert quantity in table
    const quantityText = await cartPage.page.locator('.cart_quantity button').first().textContent();
    expect(quantityText?.trim()).toBe('4');
  });

  test('TC_CART_003: Remove product from cart table', async () => {
    await productsPage.navigate('/products');
    await productsPage.addFirstProductToCart();
    await productsPage.viewCartModalLink.click();

    await expect(cartPage.cartTable).toBeVisible();
    const initialCount = await cartPage.getItemCount();

    // Delete item
    await cartPage.removeFirstItem();
    await cartPage.page.waitForTimeout(1000);

    const newCount = await cartPage.getItemCount();
    expect(newCount).toBeLessThan(initialCount);
  });
});
