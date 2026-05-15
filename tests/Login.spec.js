const { test, expect } = require('@playwright/test');
const { loginToOrangeHRM } = require('../hooks/authhooks');
const Loginlocator = require('../locators/Loginlocator');

test.beforeEach(async ({ page }) => {
  await loginToOrangeHRM(page);
  console.log(process.env.APP_USERNAME);
  console.log(process.env.APP_PASSWORD);


});

test('Dashboard Validation', async ({ page }) => {
        console.log('i love you');
        
});

