export interface LoginState {
    Pesel: string;
    Password: string;
    errors: {
        Pesel: string;
        Password: string;
    };
}
