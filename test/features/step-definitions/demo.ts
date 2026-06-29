import { Given, When, Then } from "@wdio/cucumber-framework";

console.log('demo.ts step definitions loaded');

/**
 * Selectors
 * Title:
 * CURA Healthcare Service
 *
 * Make Appointment
 * Link text:  Make Appointment
 *
 * Login page url
 * https://katalon-demo-cura.herokuapp.com/profile.php#login
 */

Given(/^the user launches the CURA web app$/, async function () {
  await browser.url("https://katalon-demo-cura.herokuapp.com/");
  await expect(browser).toHaveTitle("CURA Healthcare Service");
});

When(/^the user clicks on Make Appointment button$/, async function () {
  await $("=Make Appointment").click();
});

Then(/^the login page should be displayed$/, async function () {
  await expect(browser).toHaveUrl(/.*#login/);
}); 