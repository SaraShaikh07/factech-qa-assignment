const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const testData = require('../test-data/testData');

test.describe('SauceDemo Login Tests', () => {
  test('Valid login navigates to Products page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.goto();
    await loginPage.login(testData.users.valid.username, testData.users.valid.password);
    await productsPage.expectLoaded();
  });

  test('Invalid login shows error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(testData.users.invalid.username, testData.users.invalid.password);
    await loginPage.expectError('Username and password do not match');
  });

  test('Locked out user shows locked error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(testData.users.lockedOut.username, testData.users.lockedOut.password);
    await loginPage.expectError('Sorry, this user has been locked out');
  });
});