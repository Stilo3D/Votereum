import { IVotesData } from '../Models/responses/IVotesData';

/* eslint-disable no-unused-vars */
export interface IStore {
    isLogged: boolean;
    isLoading: boolean;
    user: null | {
        id: number;
        name: string | null;
        surname: string | null;
        role: string;
        roleName: string;
    };
    setIsLogged: (value: boolean) => void;
    setIsLoading: (value: boolean) => void;
    login: (userData: {
        id: number;
        name: string | null;
        surname: string | null;
        role: string;
        roleName: string;
    }) => void;
    logout: () => void;
    vote: null | IVotesData;
    setVote: (value: IVotesData) => void;
}
