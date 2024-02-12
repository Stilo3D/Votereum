import constants from '../constants/register.json';
const { generate } = require('pesel');

export class Register {
    constructor(page) {
        this.page = page;
        this.nameInput = page.locator('input[name="Name"]');
        this.surnameInput = page.locator('input[name="Surname"]');
        this.peselInput = page.locator('input[name="Pesel"]');
        this.idNumberInput = page.locator('input[name="IDCardNumber"]');
        this.passwordInput = page.locator('input[name="Password"]');
        this.repeatPasswordInput = page.locator('input[name="RePassword"]');
        this.registerButton = page.locator('form').getByRole('button', {
            name: constants.registerButton,
        });
    }

    async register() {
        await this.registerButton.click();
    }

    async fillTheFormData(
        pesel = generate(),
        name = 'Name',
        surname = 'Surname',
        idnumbers = [
            'GPX304775',
            'SSQ205018',
            'XXR055573',
            'VDI279130',
            'YXD002330',
            'NWH637930',
            'LBA380641',
        ],
        password = 'Haslo123#'
    ) {
        await this.nameInput.type(name);
        await this.surnameInput.type(surname);
        await this.peselInput.type(pesel);
        await this.idNumberInput.type(
            idnumbers[Math.floor(Math.random() * idnumbers.length)]
        );
        await this.passwordInput.type(password);
        await this.repeatPasswordInput.type(password);
    }
}
