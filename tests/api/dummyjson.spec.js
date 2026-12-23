const { test, expect } = require('@playwright/test');
const { DummyJsonService } = require('../../services/DummyJsonService');

test.describe('DummyJSON API Tests', () => {
  test('POST /auth/login - valid login returns token', async ({ request }) => {
    const api = new DummyJsonService(request);
    const response = await api.login('emilys', 'emilyspass');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.username).toBe('emilys');
    expect(body.accessToken).toBeTruthy();
  });

  test('POST /auth/login - invalid credentials return error', async ({ request }) => {
    const api = new DummyJsonService(request);
    const response = await api.login('wrong_user', 'wrong_pass');

    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.message).toContain('Invalid credentials');
  });

  test('GET /products - returns 200 and valid product fields', async ({ request }) => {
    const api = new DummyJsonService(request);
    const response = await api.getProducts(5);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products.length).toBeGreaterThan(0);

    const firstProduct = body.products[0];
    expect(firstProduct).toHaveProperty('id');
    expect(firstProduct).toHaveProperty('title');
    expect(firstProduct).toHaveProperty('price');
  });

  test('POST /products/add - creates a new product', async ({ request }) => {
    const api = new DummyJsonService(request);
    const newProduct = {
      title: 'Playwright Automation Book',
      price: 29.99,
    };

    const response = await api.addProduct(newProduct);
    expect([200, 201]).toContain(response.status());

    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body.title).toBe(newProduct.title);
    expect(body.price).toBe(newProduct.price);
  });
});