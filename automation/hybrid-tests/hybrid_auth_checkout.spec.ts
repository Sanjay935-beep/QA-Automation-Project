import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test.describe('Hybrid Workflow: API Discovery & UI Checkout Execution', () => {
  test('HYB-01: Query product details via REST API, then verify and purchase via UI', async ({ request, page }) => {
    // Stage 1: API Discovery - Query products list to extract target product metadata
    const apiResponse = await request.get('https://automationexercise.com/api/productsList');
    expect(apiResponse.status()).toBe(200);

    const apiBody = JSON.parse(await apiResponse.text());
    expect(apiBody.responseCode).toBe(200);
    expect(apiBody.products.length).toBeGreaterThan(0);

    // Target product from API payload
    const targetProduct = apiBody.products[0];
    const targetProductName = targetProduct.name;
    const targetProductPrice = targetProduct.price;

    // Stage 2: UI Interaction - Navigate and search for the API-discovered item
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.blockDisruptiveAds();
    await productsPage.navigate('/products');

    // Search using the exact product name from API
    await productsPage.searchProduct(targetProductName);
    await expect(productsPage.searchedProductsHeader).toBeVisible();

    // Verify UI reflects the API data
    const firstProductCard = productsPage.productCards.first();
    await expect(firstProductCard).toBeVisible();
    await expect(firstProductCard).toContainText(targetProductName);
    await expect(firstProductCard).toContainText(targetProductPrice);

    // Add to cart in UI
    await firstProductCard.locator('.add-to-cart').first().click();
    await expect(productsPage.addedModal).toBeVisible();

    // Verify cart reflects exact product fetched via API
    await productsPage.viewCartModalLink.click();
    await expect(cartPage.cartTable).toBeVisible();
    await expect(cartPage.cartTable).toContainText(targetProductName);
  });
});
