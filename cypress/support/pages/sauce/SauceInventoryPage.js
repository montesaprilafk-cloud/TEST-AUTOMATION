export const SauceInventoryPage = {
  selectors: {
    title: '[data-test="title"]',
    cartLink: '[data-test="shopping-cart-link"]',
    cartBadge: '[data-test="shopping-cart-badge"]',
    inventoryList: '[data-test="inventory-list"]',
  },

  assertPageLoaded() {
    cy.url().should("include", "/inventory.html");
    cy.get(this.selectors.title).should("have.text", "Products");
    cy.get(this.selectors.inventoryList).should("be.visible");
  },

  addProductByName(productName) {
    cy.contains('[data-test="inventory-item"]', productName).within(() => {
      cy.contains("button", /^Add to cart$/).click();
    });
  },

  removeProductByName(productName) {
    cy.contains('[data-test="inventory-item"]', productName).within(() => {
      cy.contains("button", /^Remove$/).click();
    });
  },

  assertCartBadgeCount(count) {
    if (count === 0) {
      cy.get(this.selectors.cartBadge).should("not.exist");
      return;
    }

    cy.get(this.selectors.cartBadge)
      .should("be.visible")
      .and("have.text", String(count));
  },

  openCart() {
    cy.get(this.selectors.cartLink).click();
  },

  assertProductImage({ dataTest, alt, expectedSrc, unexpectedSrc }) {
    const image = cy
      .get(`[data-test="${dataTest}"]`)
      .should("be.visible")
      .and("have.attr", "alt", alt)
      .and("have.class", "inventory_item_img")
      .and("have.attr", "src", expectedSrc);

    if (unexpectedSrc) {
      image.and("not.have.attr", "src", unexpectedSrc);
    }
  },

  assertProductImages(productImages) {
    productImages.forEach((productImage) => {
      this.assertProductImage(productImage);
    });
  },

  /**
   * visual_user intentionally serves a broken backpack asset.
   * Assert the first product image is the 404 backpack src, not the bike light asset.
   */
  assertVisualUserBackpackImage() {
    const bikeLightSrc = "/assets/bike-light-1200x1500-DxcZRFOA.jpg";
    const brokenBackpackSrc = "/assets/sl-404-Cq1a9k9X.jpg";

    cy.get('[data-test="inventory-item-sauce-labs-backpack-img"]')
      .should("be.visible")
      .and("have.attr", "alt", "Sauce Labs Backpack")
      .and("have.class", "inventory_item_img")
      .and("have.attr", "src", brokenBackpackSrc)
      .and("not.have.attr", "src", bikeLightSrc);
  },
};
