const assert = require('assert');
const MobileLoginPage = require('../pages/MobileLoginPage');
const MobileProductsPage = require('../pages/MobileProductsPage');

describe('SauceLabs Mobile App - Core Flow', () => {
  it('should show error on invalid login', async () => {
    await MobileLoginPage.login('wrong_user', 'wrong_password');
    const errorVisible = await MobileLoginPage.isErrorDisplayed();
    assert.strictEqual(errorVisible, true, 'Expected error message for invalid login');
  });

  it('should login with valid credentials and add a product to cart', async () => {
    await MobileLoginPage.login('standard_user', 'secret_sauce');
    const productsVisible = await MobileProductsPage.isProductsScreenDisplayed();
    assert.strictEqual(productsVisible, true, 'Expected Products screen after login');

    await MobileProductsPage.addFirstProductToCart();
    await MobileProductsPage.openCart();

    const cartContent = await $('~test-Cart Content');
    await cartContent.waitForDisplayed({ timeout: 10000 });
    assert.strictEqual(await cartContent.isDisplayed(), true, 'Expected Cart screen to be displayed');

    const cartItems = await $$('//android.view.ViewGroup[@content-desc="test-Item"]');
    assert.ok(cartItems.length > 0, 'Expected at least one item in the cart');
  });
});