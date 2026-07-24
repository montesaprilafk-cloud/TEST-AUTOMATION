const { defineConfig } = require("cypress");

const reportDir = process.env.CYPRESS_REPORT_DIR || "cypress/reports";

/**
 * Cypress config for the public demo suite:
 * - UI: Sauce Demo (https://www.saucedemo.com)
 * - API: Restful Booker (https://restful-booker.herokuapp.com)
 */
module.exports = defineConfig({
  viewportWidth: 1280,
  viewportHeight: 800,
  video: false,
  screenshotOnRunFailure: true,
  screenshotsFolder: `${reportDir}/screenshots`,
  retries: {
    runMode: 1,
    openMode: 0,
  },
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir,
    charts: true,
    reportPageTitle: "Sauce Demo + Restful Booker Report",
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    overwrite: true,
    html: true,
    json: true,
    reportFilename: process.env.CYPRESS_REPORT_FILENAME || "index",
  },
  e2e: {
    baseUrl: "https://www.saucedemo.com",
    specPattern: [
      "cypress/e2e/ui/**/*.cy.js",
      "cypress/e2e/api/**/*.cy.js",
    ],
    supportFile: "cypress/support/public-e2e.js",
    // Public demo credentials only (documented on Sauce Demo / Restful Booker).
    allowCypressEnv: true,
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);

      config.env.SAUCE_BASE_URL = "https://www.saucedemo.com";
      config.env.BOOKER_BASE_URL = "https://restful-booker.herokuapp.com";
      config.env.BOOKER_USERNAME = "admin";
      config.env.BOOKER_PASSWORD = "password123";
      return config;
    },
  },
});
