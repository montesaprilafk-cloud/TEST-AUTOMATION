// Support file for the public Sauce Demo + Restful Booker suite.
import "cypress-mochawesome-reporter/register";

Cypress.on("uncaught:exception", (err) => {
  if (/ResizeObserver loop limit exceeded/i.test(err.message || "")) {
    return false;
  }
  return true;
});
