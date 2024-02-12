import { expect, test } from '@playwright/test';
import { Login } from '../pages/Login';
import errorConsts from '../constants/validationErrors.json';

test.describe('Login page', () => {
    test('User can log in with valid credentials', async ({ page }) => {
        const loginPage = new Login(page);

        await loginPage.login();

        await expect(page.getByText('Twoje dane')).toBeVisible();
    });

    test('User cannot log in with invalid credentials', async ({ page }) => {
        const loginPage = new Login(page);

        await loginPage.goto();
        await loginPage.peselInput.type('12312312333');
        await loginPage.passwordInput.type('SomePassword');
        await loginPage.loginButton.click();

        await expect(
            page.locator('form').getByText(errorConsts.incorrectEmailOrPassword)
        ).toBeVisible();
    });

    test('User cannot log in with all fields empty', async ({ page }) => {
        const loginPage = new Login(page);

        await loginPage.goto();
        await loginPage.loginButton.click();

        await expect(page.getByText(errorConsts.requiredField)).toHaveCount(2);
    });

    test('User cannot log in with one field empty - password', async ({
        page,
    }) => {
        const loginPage = new Login(page);

        await loginPage.goto();
        await loginPage.peselInput.type('12312312333');

        await loginPage.loginButton.click();

        await expect(page.getByText(errorConsts.requiredField)).toHaveCount(1);
    });

    test('User cannot log in with one field empty - pesel', async ({
        page,
    }) => {
        const loginPage = new Login(page);

        await loginPage.goto();
        await loginPage.passwordInput.type('123123123');

        await loginPage.loginButton.click();

        await expect(page.getByText(errorConsts.requiredField)).toHaveCount(1);
    });
});
