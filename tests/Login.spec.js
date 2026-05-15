const { test, expect } = require('@playwright/test');
const { loginToOrangeHRM } = require('../hooks/authhooks');
// const Loginlocator = require('../locators/Loginlocator');
// const {MainMenu} = require('../locators/homelocator')
const {HomePage} = require('../pages/homepage')


test.beforeEach(async ({ page }) => {
  await loginToOrangeHRM(page);
  console.log(process.env.APP_USERNAME);
  console.log(process.env.APP_PASSWORD);
  await page.waitForTimeout(5000);

});

test('Dashboard Validation', async ({ page }) => {
       console.log('i love you');
       const home=new HomePage(page);
       await home.SelectMainMenu("PIM");
       await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');
       
       
        
});




// const { test, expect } = require('@playwright/test');

// const { loginToOrangeHRM } = require('../hooks/authhooks');

// const { HomePage } = require('../pages/HomePage');

// test.beforeEach(async ({ page }) => {

//     await loginToOrangeHRM(page);

// });

// test('Dashboard Validation',

// async ({ page }) => {

//     const home = new HomePage(page);

//     await home.SelectMainMenu('PIM');


//     await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');

// });

