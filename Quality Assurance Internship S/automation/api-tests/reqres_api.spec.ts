import { test, expect, APIResponse } from '@playwright/test';

test.describe('Playwright API Testing: ReqRes Platform', () => {
  const baseURL = 'https://reqres.in';
  const apiKey = (globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
  }).process?.env?.REQRES_API_KEY || 'reqres-free-v1';
  const defaultHeaders = {
    'Accept': 'application/json',
    'x-api-key': apiKey,
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Playwright-Test/1.0',
  };

  /**
   * Helper to check if ReqRes demo IP rate limit (40 reqs/day) has been reached.
   * Gracefully skips the test with an informative explanation if the public limit is triggered.
   */
  const checkRateLimit = (response: APIResponse): boolean => {
    if (response.status() === 429) {
      test.skip(true, 'ReqRes anonymous daily demo limit (40 reqs/day) reached from this IP. Provide REQRES_API_KEY or test when window resets.');
      return true;
    }
    return false;
  };

  test('API-RR-01: GET List Users (Page 2) returns 200 and paginated list', async ({ request }) => {
    const response = await request.get(`${baseURL}/api/users?page=2`, {
      headers: defaultHeaders,
    });

    if (checkRateLimit(response)) return;

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.page).toBe(2);
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.data[0]).toHaveProperty('id');
    expect(body.data[0]).toHaveProperty('email');
  });

  test('API-RR-02: GET Single User (Positive)', async ({ request }) => {
    const response = await request.get(`${baseURL}/api/users/2`, {
      headers: defaultHeaders,
    });

    if (checkRateLimit(response)) return;

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.data.id).toBe(2);
    expect(body.data.email).toBe('janet.weaver@reqres.in');
  });

  test('API-RR-03: GET Single User (Negative - 404 Not Found)', async ({ request }) => {
    const response = await request.get(`${baseURL}/api/users/23`, {
      headers: defaultHeaders,
    });

    if (checkRateLimit(response)) return;

    expect(response.status()).toBe(404);
  });

  test('API-RR-04: POST Create User returns 201 Created', async ({ request }) => {
    const payload = { name: 'Morpheus SDET', job: 'QA Architect' };
    const response = await request.post(`${baseURL}/api/users`, {
      data: payload,
      headers: { ...defaultHeaders, 'Content-Type': 'application/json' },
    });

    if (checkRateLimit(response)) return;

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('createdAt');
  });

  test('API-RR-05: PUT Update User returns 200 OK', async ({ request }) => {
    const payload = { name: 'Morpheus Lead', job: 'Head of Quality' };
    const response = await request.put(`${baseURL}/api/users/2`, {
      data: payload,
      headers: { ...defaultHeaders, 'Content-Type': 'application/json' },
    });

    if (checkRateLimit(response)) return;

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.job).toBe('Head of Quality');
    expect(body).toHaveProperty('updatedAt');
  });

  test('API-RR-06: DELETE User returns 204 No Content', async ({ request }) => {
    const response = await request.delete(`${baseURL}/api/users/2`, {
      headers: defaultHeaders,
    });

    if (checkRateLimit(response)) return;

    expect(response.status()).toBe(204);
  });

  test('API-RR-07: POST Register Successful returns 200 with Token', async ({ request }) => {
    const response = await request.post(`${baseURL}/api/register`, {
      data: { email: 'eve.holt@reqres.in', password: 'pistol' },
      headers: { ...defaultHeaders, 'Content-Type': 'application/json' },
    });

    if (checkRateLimit(response)) return;

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toHaveProperty('token');
  });

  test('API-RR-08: POST Register Unsuccessful (Negative - Missing Password)', async ({ request }) => {
    const response = await request.post(`${baseURL}/api/register`, {
      data: { email: 'sydney@fife' },
      headers: { ...defaultHeaders, 'Content-Type': 'application/json' },
    });

    if (checkRateLimit(response)) return;

    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.error).toBe('Missing password');
  });
});
