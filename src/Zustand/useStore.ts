import { IUserStore } from './IUserStore';
import create from 'zustand';
import { devtools } from 'zustand/middleware';

const useUserStore = create<IUserStore>()(
    devtools((set) => ({
        isLogged: false,
        user: null,
        setIsLogged: (value) => set({ isLogged: value }),
        login: (userData) => set({ user: userData, isLogged: true }),
        logout: () => set({ user: null, isLogged: false }),
    }))
);

export default useUserStore;
