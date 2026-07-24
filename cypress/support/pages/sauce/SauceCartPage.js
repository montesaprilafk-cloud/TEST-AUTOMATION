export const SauceCartPage = {
  selectors: {
    title: '[data-test="title"]',
    cartList: '[data-test="cart-list"]',
    checkoutButton: '[data-test="checkout"]',
    continueShoppingButton: '[data-test="continue-shopping"]',
  },

  assertPageLoaded() {
    cy.url().should("include", "/cart.html");
    cy.get(this.selectors.title).should("have.text", "Your Cart");
    cy.get(this.selectors.cartList).should("be.visible");
  },

  assertItemInCart(productName) {
    cy.contains('[data-test="inventory-item"]', productName).should(
      "be.visible",
    );
  },

  assertItemNotInCart(productName) {
    cy.contains('[data-test="inventory-item"]', productName).should(
      "not.exist",
    );
  },

  removeItem(productName) {
    cy.contains('[data-test="inventory-item"]', productName).within(() => {
      cy.contains("button", /^Remove$/).click();
    });
  },

  clickCheckout() {
    cy.get(this.selectors.checkoutButton).should("be.visible").click();
  },
};
