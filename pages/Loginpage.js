const Loginlocator = require('../locators/Loginlocator');

class LoginPage {

    constructor(page) {

        this.page = page;

    }

    async openUrl() {

        await this.page.goto(process.env.BASE_URL);

    }

    async login(username, password) {

        await this.page.fill(
            Loginlocator.Username,
            username
        );

        await this.page.fill(
            Loginlocator.Password,
            password
        );

        await this.page.click(
            Loginlocator.login
        );

    }

}

module.exports = { LoginPage };