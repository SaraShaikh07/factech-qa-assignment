const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const testData = require('../test-data/testData');

test('End-to-end purchase flow succeeds', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login(testData.users.valid.username, testData.users.valid.password);
  await productsPage.expectLoaded();

  await productsPage.addProductToCart(testData.productName);
  await productsPage.openCart();

  await cartPage.expectItemInCart(testData.productName);
  await cartPage.proceedToCheckout();

  await checkoutPage.fillDetails(
    testData.checkout.firstName,
    testData.checkout.lastName,
    testData.checkout.postalCode
  );
  await checkoutPage.finishOrder();
  await checkoutPage.expectOrderConfirmed();
});