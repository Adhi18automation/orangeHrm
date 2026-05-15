const { LoginPage } = require('../pages/LoginPage');

async function loginToOrangeHRM(page) {

    const loginPage = new LoginPage(page);

    await loginPage.openUrl();

    await loginPage.login(

        process.env.APP_USERNAME,

        process.env.APP_PASSWORD

    );

}

module.exports = { loginToOrangeHRM };