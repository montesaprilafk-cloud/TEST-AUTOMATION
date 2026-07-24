export const SauceLoginPage = {
  selectors: {
    usernameInput: '[data-test="username"]',
    passwordInput: '[data-test="password"]',
    loginButton: '[data-test="login-button"]',
    errorMessage: '[data-test="error"]',
  },

  open() {
    cy.visit("/");
    this.assertPageLoaded();
  },

  assertPageLoaded() {
    cy.get(this.selectors.usernameInput).should("be.visible");
    cy.get(this.selectors.passwordInput).should("be.visible");
    cy.get(this.selectors.loginButton).should("be.visible");
  },

  typeUsername(username) {
    cy.get(this.selectors.usernameInput).clear().type(username);
  },

  typePassword(password) {
    cy.get(this.selectors.passwordInput).clear().type(password);
  },

  clickLogin() {
    cy.get(this.selectors.loginButton).should("be.visible").click();
  },

  login(username, password) {
    this.typeUsername(username);
    this.typePassword(password);
    this.clickLogin();
  },

  assertErrorMessage(message) {
    cy.get(this.selectors.errorMessage)
      .should("be.visible")
      .and("contain.text", message);
  },
};
