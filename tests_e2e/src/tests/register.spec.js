import { expect, test } from '@playwright/test';
import { Login } from '../pages/Login';
import { Register } from '../pages/Register';
import errorConsts from '../constants/validationErrors.json';
import registrationConsts from '../constants/register.json';

test.describe('Register page', () => {
    test('User cannot register with all fields empty', async ({ page }) => {
        const loginPage = new Login(page);
        const registerPage = new Register(page);

        await loginPage.goto();
        await loginPage.openRegisterPage();
        await registerPage.register();

        await expect(page.getByText(errorConsts.requiredField)).toHaveCount(6);
    });

    test('User can register an account', async ({ page }) => {
        const loginPage = new Login(page);
        const registerPage = new Register(page);

        await loginPage.goto();
        await loginPage.openRegisterPage();
        await registerPage.fillTheFormData();
        await registerPage.register();

        await expect(
            page.getByText(registrationConsts.successful)
        ).toBeVisible();
    });

    test('User cannot register using too long pesel', async ({ page }) => {
        const loginPage = new Login(page);
        const registerPage = new Register(page);

        await loginPage.goto();
        await loginPage.openRegisterPage();
        await registerPage.fillTheFormData('123123123123123');
        await registerPage.register();

        await expect(page.getByText(errorConsts.incorrectPesel)).toBeVisible();
    });

    test('User cannot register using too short pesel', async ({ page }) => {
        const loginPage = new Login(page);
        const registerPage = new Register(page);

        await loginPage.goto();
        await loginPage.openRegisterPage();
        await registerPage.fillTheFormData('123123');
        await registerPage.register();

        await expect(page.getByText(errorConsts.incorrectPesel)).toBeVisible();
    });

    test('User cannot register with name and surname fields empty', async ({
        page,
    }) => {
        const loginPage = new Login(page);
        const registerPage = new Register(page);

        await loginPage.goto();
        await loginPage.openRegisterPage();
        await registerPage.fillTheFormData(undefined, '', '');
        await registerPage.register();

        await expect(page.getByText(errorConsts.requiredField)).toHaveCount(2);
    });

    test('User cannot register using invalid ID card number', async ({
        page,
    }) => {
        const loginPage = new Login(page);
        const registerPage = new Register(page);

        await loginPage.goto();
        await loginPage.openRegisterPage();
        await registerPage.fillTheFormData(undefined, undefined, undefined, [
            'RA',
        ]);
        await registerPage.register();

        await expect(page.getByText(errorConsts.idCard)).toBeVisible();
    });

    test('User cannot register using already used PESEL', async ({ page }) => {
        const loginPage = new Login(page);
        const registerPage = new Register(page);

        await loginPage.goto();
        await loginPage.openRegisterPage();
        await registerPage.fillTheFormData('01234567891');
        await registerPage.register();

        await expect(
            page.locator('form').getByText(errorConsts.usedPesel)
        ).toBeVisible();
    });
});
