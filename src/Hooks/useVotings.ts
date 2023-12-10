import { IServerResponse } from '../Models/IServerResponse';
import { AxiosError } from 'axios';
import axiosAuth from '../Setup/axios/AuthInstance';
import { ENDPOINTS, LOCALSTORAGE } from '../utils/consts';
import useStore from '../Zustand/useStore';
import AuthService from '../Services/AuthService';
import jwtDecode from 'jwt-decode';

const useVotings = () => {
    const { user } = useStore();
    const { userToState } = AuthService();

    const getVoting = async (
        type: number,
        id: number
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetVoting + '?TypeId=' + type + '&VotingId=' + id,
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
    const getVotings = async (): Promise<IServerResponse> => {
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
            const response = await axiosAuth.get(
                ENDPOINTS.GetUserVotings + '?UserId=' + userId,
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

    const getVotingResults = async (id: number): Promise<IServerResponse> => {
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
            const response = await axiosAuth.get(
                ENDPOINTS.GetVotingResults + '?votingId=' + id,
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

    const getVotingsByType = async (id: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetVotingsByType + '?VotingType=' + id,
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

    const openVoting = async (id?: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.OpenVoting + '?VotingId=' + id,
                {},
                {
                    headers: {
                        'Content-Type': 'application/json',
                        authorization:
                            'Bearer ' +
                            localStorage.getItem(LOCALSTORAGE.accessToken),
                    },
                }
            );

            return { succeed: true, message: response.data.message };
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
    const closeVoting = async (id?: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.CloseVoting + '?VotingId=' + id,
                {},
                {
                    headers: {
                        'Content-Type': 'application/json',
                        authorization:
                            'Bearer ' +
                            localStorage.getItem(LOCALSTORAGE.accessToken),
                    },
                }
            );

            return { succeed: true, message: response.data.message };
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
        getVoting,
        getVotings,
        getVotingsByType,
        getVotingResults,
        openVoting,
        closeVoting,
    };
};
export default useVotings;
