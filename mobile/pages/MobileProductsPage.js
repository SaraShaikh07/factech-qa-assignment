class MobileProductsPage {
  get productsHeader() {
    return $('~test-PRODUCTS');
  }

  get firstAddToCartButton() {
    return $('(//android.view.ViewGroup[@content-desc="test-ADD TO CART"])[1]');
  }

  get cartBadge() {
    return $('~test-Cart');
  }

  async isProductsScreenDisplayed() {
    await this.productsHeader.waitForDisplayed({ timeout: 10000 });
    return await this.productsHeader.isDisplayed();
  }

  async addFirstProductToCart() {
    await this.firstAddToCartButton.waitForDisplayed({ timeout: 10000 });
    await this.firstAddToCartButton.click();
  }

  async openCart() {
    await this.cartBadge.click();
  }
}

module.exports = new MobileProductsPage();