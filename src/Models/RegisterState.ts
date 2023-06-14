export interface RegisterState {
    Pesel: string;
    Name: string;
    Surname: string;
    Email: string;
    Password: string;
    RePassword: string;
    IDCardNumber: string;
    errors: {
        Pesel: string;
        Name: string;
        Surname: string;
        Email: string;
        Password: string;
        RePassword: string;
        IDCardNumber: string;
    };
}
