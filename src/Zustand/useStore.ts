import { IStore } from './IStore';
import create from 'zustand';
import { devtools } from 'zustand/middleware';
import { IVotingData } from '../Models/responses/IVotingData';
import { ISessionVotingsData } from '../Models/responses/ISessionVotingsData';

const useStore = create<IStore>()(
    devtools((set) => ({
        isLogged: false,
        isLoading: false,
        user: null,
        vote: null,
        currentAddress: '',
        previousAddress: '',
        setIsLogged: (value) => set({ isLogged: value }),
        setIsLoading: (value) => set({ isLoading: value }),
        login: (userData) => set({ user: userData, isLogged: true }),
        logout: () => set({ user: null, isLogged: false }),
        setVote: (value: IVotingData) => set({ vote: value }),
        setSessionVote: (value: ISessionVotingsData) => set({ vote: value }),
        setAddress: (value: string) =>
            set((state) => ({
                currentAddress: value,
                previousAddress: state.currentAddress,
            })),
        setCurrent: (value: string) => set({ currentAddress: value }),
    }))
);

export default useStore;
