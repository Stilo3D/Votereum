import { IVotesData } from '../Models/responses/IVotesData';

/* eslint-disable no-unused-vars */
export interface IStore {
    isLogged: boolean;
    isLoading: boolean;
    user: null | { id: number; role: string };
    setIsLogged: (value: boolean) => void;
    setIsLoading: (value: boolean) => void;
    login: (userData: { id: number; role: string }) => void;
    logout: () => void;
    vote: null | IVotesData;
    setVote: (value: IVotesData) => void;
}
