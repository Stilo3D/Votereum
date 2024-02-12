import constants from '../constants/login.json';

exports.Login = class Login {
    constructor(page) {
        this.page = page;
        this.peselInput = page.locator('input[name="Pesel"]');
        this.passwordInput = page.locator('input[name="Password"]');
        this.registerButton = page
            .locator('form')
            .getByRole('button', { name: constants.registerButton });
        this.loginButton = page.locator('form').getByRole('button', {
            name: constants.loginButton,
        });
    }

    async goto() {
        await this.page.goto(process.env.URL);
    }

    async openRegisterPage() {
        await this.registerButton.click();
    }

    async login() {
        await this.goto();
        await this.peselInput.type(process.env.USER_PESEL);
        await this.passwordInput.type(process.env.USER_PASSWORD);
        await this.loginButton.click();
    }
};
