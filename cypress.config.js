const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://practice.expandtesting.com",
    supportFile: "cypress/support/e2e.js"
  },
});
