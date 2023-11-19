import { ISessionVotingsData } from '../Models/responses/ISessionVotingsData';
import { IVotingData } from '../Models/responses/IVotingData';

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
    currentAddress: string;
    previousAddress: string;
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
    vote: null | IVotingData | ISessionVotingsData;
    setVote: (value: IVotingData) => void;
    setSessionVote: (value: ISessionVotingsData) => void;
    setAddress: (value: string) => void;
    setCurrent: (value: string) => void;
}
