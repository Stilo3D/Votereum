import { IServerResponse } from '../Models/IServerResponse';
import { AxiosError } from 'axios';
import axiosAuth from '../Setup/axios/AuthInstance';
import useStore from '../Zustand/useStore';
import AuthService from '../Services/AuthService';
import { ENDPOINTS, LOCALSTORAGE } from '../utils/consts';
import { ICreateVotingProcedure } from '../Models/requests/ICreateVotingProcedure';
import { ICreateParliamentVotingState } from '../Models/CreateParliamentVotingState';
import { IUpdateVotingProcedure } from '../Models/requests/IUpdateVotingProcedure';
import jwtDecode from 'jwt-decode';

const putData = () => {
    const { user } = useStore();
    const { userToState } = AuthService();

    const createVotingProcedure = async (
        data: ICreateVotingProcedure
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.CreateVoting,
                {
                    TypeId: data.Type,
                    Name: data.Title,
                    Description: data.Description,
                    ManagerId: data.MgmtPerson,
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        authorization:
                            'Bearer ' +
                            localStorage.getItem(LOCALSTORAGE.accessToken),
                    },
                }
            );
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            const axiosError = error as AxiosError;
            return {
                succeed: false,
                errorMessage:
                    axiosError.response !== undefined
                        ? axiosError.response.data
                        : 'Wystapił błąd',
            };
        }
    };
    const updateVotingProcedure = async (
        data: ICreateVotingProcedure
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.UpdateVoting,
                {
                    TypeId: data.Type,
                    Name: data.Title,
                    Description: data.Description,
                    ManagerId: data.MgmtPerson,
                    UpdateId: data.IdUpdate,
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        authorization:
                            'Bearer ' +
                            localStorage.getItem(LOCALSTORAGE.accessToken),
                    },
                }
            );
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            const axiosError = error as AxiosError;
            return {
                succeed: false,
                errorMessage:
                    axiosError.response !== undefined
                        ? axiosError.response.data
                        : 'Wystapił błąd',
            };
        }
    };
    const updateVotingProcedureAsManager = async (
        data: IUpdateVotingProcedure
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.UpdateVotingAsManager,
                {
                    Name: data.Title,
                    Description: data.Description,
                    StartDate: data.StartDate,
                    EndDate: data.EndDate,
                    VotingId: data.VotingId,
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        authorization:
                            'Bearer ' +
                            localStorage.getItem(LOCALSTORAGE.accessToken),
                    },
                }
            );
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            const axiosError = error as AxiosError;
            return {
                succeed: false,
                errorMessage:
                    axiosError.response !== undefined
                        ? axiosError.response.data
                        : 'Wystapił błąd',
            };
        }
    };

    const createParliamentVoting = async (
        data: ICreateParliamentVotingState
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.CreateSessionVoting,
                {
                    SessionId: data.Session,
                    TypeId: data.VotingType,
                    Order: data.Order,
                    Name: data.Title,
                    Description: data.Description,
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        authorization:
                            'Bearer ' +
                            localStorage.getItem(LOCALSTORAGE.accessToken),
                    },
                }
            );
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            const axiosError = error as AxiosError;
            return {
                succeed: false,
                errorMessage:
                    axiosError.response !== undefined
                        ? axiosError.response.data
                        : 'Wystapił błąd',
            };
        }
    };
    const updateParliamentVoting = async (
        data: ICreateParliamentVotingState
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.UpdateSessionVoting,
                {
                    SessionId: data.Session,
                    TypeId: data.VotingType,
                    Order: data.Order,
                    Name: data.Title,
                    Description: data.Description,
                    UpdateId: data.IdUpdate,
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        authorization:
                            'Bearer ' +
                            localStorage.getItem(LOCALSTORAGE.accessToken),
                    },
                }
            );
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            const axiosError = error as AxiosError;
            return {
                succeed: false,
                errorMessage:
                    axiosError.response !== undefined
                        ? axiosError.response.data
                        : 'Wystapił błąd',
            };
        }
    };
    const addCandidates = async (data: string[]): Promise<IServerResponse> => {
        try {
            userToState();
            let userId = user?.id;
            if (userId == undefined || userId == null) {
                const token = localStorage.getItem(LOCALSTORAGE.accessToken);
                if (token) {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    const decodedToken: any = jwtDecode(token);
                    userId = decodedToken.sub;
                }
            }
            await axiosAuth.post(
                ENDPOINTS.AddCandidates,
                {
                    candidatesList: data,
                    userId: userId,
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        authorization:
                            'Bearer ' +
                            localStorage.getItem(LOCALSTORAGE.accessToken),
                    },
                }
            );
            return { succeed: true };
        } catch (error) {
            const axiosError = error as AxiosError;

            return {
                succeed: false,
                errorMessage:
                    axiosError.response !== undefined
                        ? axiosError.response.data
                        : 'Wystapił błąd',
            };
        }
    };
    return {
        createVotingProcedure,
        updateVotingProcedure,
        addCandidates,
        createParliamentVoting,
        updateVotingProcedureAsManager,
        updateParliamentVoting,
    };
};
export default putData;
