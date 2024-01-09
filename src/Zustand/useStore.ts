/* eslint-disable no-unused-vars */
import { IStore } from './IStore';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { IVotingData } from '../Models/responses/IVotingData';
import { ISessionVotingsData } from '../Models/responses/ISessionVotingsData';

const initialState = {
    isLogged: false,
    isLoading: false,
    user: null,
};

const useStore = create<IStore>()(
    devtools((set) => ({
        isLogged: false,
        isLoading: false,
        user: null,
        vote: null,
        setIsLogged: (value) => set({ isLogged: value }),
        setIsLoading: (value) => set({ isLoading: value }),
        login: (userData) => set({ user: userData, isLogged: true }),
        logout: () => set(initialState),
        setVote: (value: IVotingData) => set({ vote: value }),
        setSessionVote: (value: ISessionVotingsData) => set({ vote: value }),
    }))
);

export default useStore;
