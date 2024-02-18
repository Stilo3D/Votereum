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
        isEnvoy: boolean;
        position?: string;
    };
    setIsLogged: (value: boolean) => void;
    setIsLoading: (value: boolean) => void;
    login: (userData: {
        id: number;
        name: string | null;
        surname: string | null;
        role: string;
        roleName: string;
        isEnvoy: boolean;
        position?: string;
    }) => void;
    logout: () => void;
    vote: null | IVotingData | ISessionVotingsData;
    setVote: (value: IVotingData) => void;
    setSessionVote: (value: ISessionVotingsData) => void;
}
