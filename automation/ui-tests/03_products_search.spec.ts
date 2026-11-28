import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { searchQueries } from '../fixtures/testData';

test.describe('Module 3: Products Catalog & Search', () => {
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    await productsPage.blockDisruptiveAds();
    await productsPage.navigate('/products');
  });

  test('TC_PROD_001: Verify All Products catalog and single product detail page', async () => {
    // 1. Verify on Products page
    await expect(productsPage.allProductsHeader).toBeVisible();
    await expect(productsPage.productCards.first()).toBeVisible();

    // 2. Open first product details
    await productsPage.viewFirstProductDetails();

    // 3. Assert product details fields
    await expect(productsPage.productName).toBeVisible();
    await expect(productsPage.productCategory).toBeVisible();
    await expect(productsPage.productPrice).toBeVisible();
    await expect(productsPage.productAvailability).toContainText('In Stock');
    await expect(productsPage.productCondition).toContainText('New');
  });

  test('TC_PROD_002: Search product with valid keyword and verify filtered items', async () => {
    await expect(productsPage.allProductsHeader).toBeVisible();
    await productsPage.searchProduct(searchQueries.validProduct);

    // Verify searched header is displayed
    await expect(productsPage.searchedProductsHeader).toBeVisible();

    // Verify at least one product card is returned
    const count = await productsPage.productCards.count();
    expect(count).toBeGreaterThan(0);
  });

  test('TC_PROD_003: Search with non-existent keyword', async () => {
    await productsPage.searchProduct(searchQueries.invalidProduct);
    await expect(productsPage.searchedProductsHeader).toBeVisible();

    // No products should be visible in search results
    const count = await productsPage.productCards.count();
    expect(count).toBe(0);
  });
});
