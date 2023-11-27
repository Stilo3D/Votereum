import { AxiosError } from 'axios';
import { IServerResponse } from '../Models/IServerResponse';
import axiosAuth from '../Setup/axios/AuthInstance';
// import useStore from '../Zustand/useStore';
import { ENDPOINTS, LOCALSTORAGE } from '../utils/consts';

const useSessions = () => {
    // const { user } = useStore();
    const getSessions = async (): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetSessionsParliament,
                {
                    headers: {
                        authorization:
                            'Bearer ' +
                            localStorage.getItem(LOCALSTORAGE.accessToken),
                    },
                }
            );
            const rawData = response.data;
            return { succeed: true, data: rawData };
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
    const getSession = async (id: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetSession + '?SessionId=' + id,
                {
                    headers: {
                        authorization:
                            'Bearer ' +
                            localStorage.getItem(LOCALSTORAGE.accessToken),
                    },
                }
            );
            const rawData = response.data;
            return { succeed: true, data: rawData };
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

    const getSessionVoting = async (id: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetSessionVoting + '?VotingId=' + id,
                {
                    headers: {
                        authorization:
                            'Bearer ' +
                            localStorage.getItem(LOCALSTORAGE.accessToken),
                    },
                }
            );
            const rawData = response.data;
            return { succeed: true, data: rawData };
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
    const getSessionVotings = async (id: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetSessionVotings + '?SessionId=' + id,
                {
                    headers: {
                        authorization:
                            'Bearer ' +
                            localStorage.getItem(LOCALSTORAGE.accessToken),
                    },
                }
            );
            const rawData = response.data;
            return { succeed: true, data: rawData };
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

    const setSessionStatus = async (
        sessionId: number,
        statusId: number | null
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.SetSessionStatus,
                {
                    SessionId: sessionId,
                    StatusId: statusId,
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
            const rawData = await response.data.message;
            return { succeed: true, data: rawData };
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
        getSessions,
        getSession,
        getSessionVoting,
        getSessionVotings,
        setSessionStatus,
    };
};

export default useSessions;
