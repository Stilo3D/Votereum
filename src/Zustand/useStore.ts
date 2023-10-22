import { IStore } from './IStore';
import create from 'zustand';
import { devtools } from 'zustand/middleware';
import { IVotesData } from '../Models/responses/IVotesData';

const useStore = create<IStore>()(
    devtools((set) => ({
        isLogged: false,
        isLoading: false,
        user: null,
        vote: null,
        setIsLogged: (value) => set({ isLogged: value }),
        setIsLoading: (value) => set({ isLoading: value }),
        login: (userData) => set({ user: userData, isLogged: true }),
        logout: () => set({ user: null, isLogged: false }),
        setVote: (value: IVotesData) => set({ vote: value }),
    }))
);

export default useStore;
