import { test, expect } from '@playwright/test';

test.describe('Playwright API Testing: Automation Exercise REST API', () => {
  const baseURL = 'https://automationexercise.com';

  test('API-AE-01: GET All Products List returns 200 and products array', async ({ request }) => {
    const response = await request.get(`${baseURL}/api/productsList`);
    expect(response.status()).toBe(200);

    const body = JSON.parse(await response.text());
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products.length).toBeGreaterThan(0);
    expect(body.products[0]).toHaveProperty('id');
    expect(body.products[0]).toHaveProperty('name');
    expect(body.products[0]).toHaveProperty('price');
  });

  test('API-AE-02: POST To All Products List returns 405 Method Not Supported', async ({ request }) => {
    const response = await request.post(`${baseURL}/api/productsList`);
    const body = JSON.parse(await response.text());
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('API-AE-03: GET All Brands List returns 200 and brands array', async ({ request }) => {
    const response = await request.get(`${baseURL}/api/brandsList`);
    expect(response.status()).toBe(200);

    const body = JSON.parse(await response.text());
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.brands)).toBe(true);
    expect(body.brands.length).toBeGreaterThan(0);
  });

  test('API-AE-04: POST To Search Product with parameter returns matching products', async ({ request }) => {
    const response = await request.post(`${baseURL}/api/searchProduct`, {
      form: {
        search_product: 'top'
      }
    });

    expect(response.status()).toBe(200);
    const body = JSON.parse(await response.text());
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBe(true);
  });
});
