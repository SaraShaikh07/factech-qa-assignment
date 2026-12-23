class MobileLoginPage {
  get usernameInput() {
    return $('~test-Username');
  }

  get passwordInput() {
    return $('~test-Password');
  }

  get loginButton() {
    return $('~test-LOGIN');
  }

  get errorMessage() {
    return $('~test-Error message');
  }

  async login(username, password) {
    await this.usernameInput.waitForDisplayed({ timeout: 10000 });
    await this.usernameInput.setValue(username);
    await this.passwordInput.setValue(password);
    await this.loginButton.click();
  }

  async isErrorDisplayed() {
    await this.errorMessage.waitForDisplayed({ timeout: 5000 });
    return await this.errorMessage.isDisplayed();
  }
}

module.exports = new MobileLoginPage();