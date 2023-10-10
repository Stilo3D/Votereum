/* eslint-disable no-unused-vars */
export interface IUserStore {
    isLogged: boolean;
    user: null | { id: number; role: string };
    setIsLogged: (value: boolean) => void;
    login: (userData: { id: number; role: string }) => void;
    logout: () => void;
}
