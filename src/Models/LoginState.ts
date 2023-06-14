export interface LoginState {
    Email: string;
    Password: string;
    errors: {
        Email: string;
        Password: string;
    };
}
