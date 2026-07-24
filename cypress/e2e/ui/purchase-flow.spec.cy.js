import { SauceLoginPage } from "../../support/pages/sauce/SauceLoginPage";
import { SauceInventoryPage } from "../../support/pages/sauce/SauceInventoryPage";
import { SauceCartPage } from "../../support/pages/sauce/SauceCartPage";
import { SauceCheckoutPage } from "../../support/pages/sauce/SauceCheckoutPage";

describe("Sauce Demo — Purchase flow", () => {
  beforeEach(function () {
    cy.fixture("ui/users.json").then((users) => {
      cy.fixture("ui/checkout.json").then((checkout) => {
        this.users = users;
        this.checkout = checkout;
      });
    });
  });

  it("[SAUCE-001] should log in, add items to the cart, and complete checkout", function () {
    const [firstProduct, secondProduct] = this.checkout.products;

    // Arrange — login
    SauceLoginPage.open();
    SauceLoginPage.login(this.users.valid.username, this.users.valid.password);
    SauceInventoryPage.assertPageLoaded();
    SauceInventoryPage.assertProductImages(this.checkout.productImages);

    // Act — add to cart
    SauceInventoryPage.addProductByName(firstProduct);
    SauceInventoryPage.assertCartBadgeCount(1);
    SauceInventoryPage.addProductByName(secondProduct);
    SauceInventoryPage.assertCartBadgeCount(2);
    SauceInventoryPage.openCart();
    SauceCartPage.assertPageLoaded();
    SauceCartPage.assertItemInCart(firstProduct);
    SauceCartPage.assertItemInCart(secondProduct);

    // Act — checkout
    SauceCartPage.clickCheckout();
    SauceCheckoutPage.assertInfoPageLoaded();
    SauceCheckoutPage.fillCustomerInfo(this.checkout.customer);
    SauceCheckoutPage.clickContinue();
    SauceCheckoutPage.assertOverviewPageLoaded();
    SauceCheckoutPage.assertOverviewContainsItem(firstProduct);
    SauceCheckoutPage.assertOverviewContainsItem(secondProduct);
    SauceCheckoutPage.clickFinish();

    // Assert
    SauceCheckoutPage.assertCompletePageLoaded();
  });

  it("[SAUCE-002] should show an error for a locked-out user", function () {
    // Arrange
    SauceLoginPage.open();

    // Act
    SauceLoginPage.login(
      this.users.lockedOut.username,
      this.users.lockedOut.password,
    );

    // Assert — locked-out users never reach inventory, so product images are not shown
    SauceLoginPage.assertErrorMessage(
      "Sorry, this user has been locked out.",
    );
    cy.url().should("not.include", "/inventory.html");
  });
  
  // NOTE: visual_user intentionally serves a broken backpack asset.
  // Assert the first product image is the 404 backpack asset, not the bike light image
  it("[SAUCE-003] should complete purchase as visual_user with broken backpack image", function () {
    const [firstProduct, secondProduct] = this.checkout.products;

    // Arrange — login as visual_user
    SauceLoginPage.open();
    SauceLoginPage.login(
      this.users.visual.username,
      this.users.visual.password,
    );
    SauceInventoryPage.assertPageLoaded();
    // visual_user only: first image is the 404 backpack asset, not the bike light image
    SauceInventoryPage.assertVisualUserBackpackImage();

    // Act — add to cart
    SauceInventoryPage.addProductByName(firstProduct);
    SauceInventoryPage.assertCartBadgeCount(1);
    SauceInventoryPage.addProductByName(secondProduct);
    SauceInventoryPage.assertCartBadgeCount(2);
    SauceInventoryPage.openCart();
    SauceCartPage.assertPageLoaded();
    SauceCartPage.assertItemInCart(firstProduct);
    SauceCartPage.assertItemInCart(secondProduct);

    // Act — checkout
    SauceCartPage.clickCheckout();
    SauceCheckoutPage.assertInfoPageLoaded();
    SauceCheckoutPage.fillCustomerInfo(this.checkout.customer);
    SauceCheckoutPage.clickContinue();
    SauceCheckoutPage.assertOverviewPageLoaded();
    SauceCheckoutPage.assertOverviewContainsItem(firstProduct);
    SauceCheckoutPage.assertOverviewContainsItem(secondProduct);
    SauceCheckoutPage.clickFinish();

    // Assert
    SauceCheckoutPage.assertCompletePageLoaded();
  });

  it("[SAUCE-004] should block checkout when required customer fields are missing", function () {
    const [firstProduct] = this.checkout.products;

    // Arrange — reach checkout with an empty customer form
    SauceLoginPage.open();
    SauceLoginPage.login(this.users.valid.username, this.users.valid.password);
    SauceInventoryPage.assertPageLoaded();
    SauceInventoryPage.assertProductImages(this.checkout.productImages);
    SauceInventoryPage.addProductByName(firstProduct);
    SauceInventoryPage.openCart();
    SauceCartPage.clickCheckout();
    SauceCheckoutPage.assertInfoPageLoaded();
    SauceCheckoutPage.clearCustomerInfo();

    // Act
    SauceCheckoutPage.clickContinue();

    // Assert
    SauceCheckoutPage.assertErrorMessage("Error: First Name is required");
    cy.url().should("include", "/checkout-step-one.html");
  });
});
