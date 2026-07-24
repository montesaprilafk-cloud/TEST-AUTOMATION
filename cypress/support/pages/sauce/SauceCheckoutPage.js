export const SauceCheckoutPage = {
  selectors: {
    title: '[data-test="title"]',
    firstNameInput: '[data-test="firstName"]',
    lastNameInput: '[data-test="lastName"]',
    postalCodeInput: '[data-test="postalCode"]',
    continueButton: '[data-test="continue"]',
    cancelButton: '[data-test="cancel"]',
    finishButton: '[data-test="finish"]',
    errorMessage: '[data-test="error"]',
    summaryInfo: '[data-test="checkout-summary-container"]',
    completeHeader: '[data-test="complete-header"]',
    backHomeButton: '[data-test="back-to-products"]',
  },

  assertInfoPageLoaded() {
    cy.url().should("include", "/checkout-step-one.html");
    cy.get(this.selectors.title).should("have.text", "Checkout: Your Information");
  },

  assertOverviewPageLoaded() {
    cy.url().should("include", "/checkout-step-two.html");
    cy.get(this.selectors.title).should("have.text", "Checkout: Overview");
    cy.get(this.selectors.summaryInfo).should("be.visible");
  },

  assertCompletePageLoaded() {
    cy.url().should("include", "/checkout-complete.html");
    cy.get(this.selectors.completeHeader)
      .should("be.visible")
      .and("have.text", "Thank you for your order!");
  },

  fillCustomerInfo({ firstName, lastName, postalCode }) {
    if (firstName !== undefined) {
      cy.get(this.selectors.firstNameInput).clear().type(firstName);
    }
    if (lastName !== undefined) {
      cy.get(this.selectors.lastNameInput).clear().type(lastName);
    }
    if (postalCode !== undefined) {
      cy.get(this.selectors.postalCodeInput).clear().type(postalCode);
    }
  },

  clearCustomerInfo() {
    cy.get(this.selectors.firstNameInput).clear();
    cy.get(this.selectors.lastNameInput).clear();
    cy.get(this.selectors.postalCodeInput).clear();
  },

  clickContinue() {
    cy.get(this.selectors.continueButton).should("be.visible").click();
  },

  clickFinish() {
    cy.get(this.selectors.finishButton).should("be.visible").click();
  },

  assertErrorMessage(message) {
    cy.get(this.selectors.errorMessage)
      .should("be.visible")
      .and("contain.text", message);
  },

  assertOverviewContainsItem(productName) {
    cy.contains('[data-test="inventory-item"]', productName).should(
      "be.visible",
    );
  },
};
