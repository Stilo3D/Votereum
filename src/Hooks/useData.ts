import { IServerResponse } from '../Models/IServerResponse';
import { AxiosError } from 'axios';
import axiosAuth from '../Setup/axios/AuthInstance';
import { ENDPOINTS, LOCALSTORAGE } from '../utils/consts';
import { ISetRole } from '../Models/requests/ISetRole';
import useUserStore from '../Zustand/useStore';
import AuthService from '../Services/AuthService';
import jwtDecode from 'jwt-decode';
import { ISendVote } from '../Models/requests/ISendVote';
import { IUsersData } from '../Models/responses/IUsersData';
import { IPaginatedReq } from '../Models/requests/IPaginatedReq';

const useData = () => {
    const { user } = useUserStore();
    const { userToState } = AuthService();
    const getUsersData = async (): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(ENDPOINTS.GetUsers, {
                headers: {
                    authorization:
                        'Bearer ' +
                        localStorage.getItem(LOCALSTORAGE.accessToken),
                },
            });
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

    const getUserData = async (id: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetUser + '?UserId=' + id,
                {
                    headers: {
                        authorization:
                            'Bearer ' +
                            localStorage.getItem(LOCALSTORAGE.accessToken),
                    },
                }
            );
            const rawData: IUsersData = response.data;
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

    const getFilteredUsersData = async (
        search: string,
        req: IPaginatedReq
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetFilteredUsers +
                    '?search=' +
                    search +
                    '&pageNumber=' +
                    req.pageNumber +
                    '&pageSize=' +
                    req.pageSize,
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

    const getEnvoysData = async (
        req: IPaginatedReq
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetEnvoys +
                    '?pageNumber=' +
                    req.pageNumber +
                    '&pageSize=' +
                    req.pageSize,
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
    const getRolesData = async (): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(ENDPOINTS.GetRoles, {
                headers: {
                    authorization:
                        'Bearer ' +
                        localStorage.getItem(LOCALSTORAGE.accessToken),
                },
            });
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
    const setUserRole = async (data: ISetRole): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.SetUserRole,
                {
                    userId: data.userId,
                    roleId: data.roleId,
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
    const getVotesData = async (): Promise<IServerResponse> => {
        try {
            userToState();
            let userId = user?.id;
            if (userId == undefined || userId == null) {
                const token = localStorage.getItem(LOCALSTORAGE.accessToken);

                if (token) {
                    const decodedToken: any = jwtDecode(token);
                    userId = decodedToken.sub;
                }
            }
            const response = await axiosAuth.get(
                ENDPOINTS.GetUserVotes + '?UserId=' + userId,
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
    const sendVote = async (data: ISendVote): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.SendVote,
                {
                    UserId: data.UserId,
                    VoteId: data.VoteId,
                    CandidateNumber: data.CandidateNr,
                },
                {
                    headers: {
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
    const getManagementPeople = async (): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(ENDPOINTS.GetManagers, {
                headers: {
                    authorization:
                        'Bearer ' +
                        localStorage.getItem(LOCALSTORAGE.accessToken),
                },
            });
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
    const getVoteResultsData = async (
        VoteId: number
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetVoteResults + '?VoteId=' + VoteId,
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
    const getVoteCandidatesData = async (
        VoteId: number
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetVoteCandidates + '?VoteId=' + VoteId,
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

    const getManagerVotings = async (): Promise<IServerResponse> => {
        try {
            let userId = user?.id;
            if (userId == undefined || userId == null) {
                const token = localStorage.getItem(LOCALSTORAGE.accessToken);

                if (token) {
                    const decodedToken: any = jwtDecode(token);
                    userId = decodedToken.sub;
                }
            }
            const response = await axiosAuth.get(
                ENDPOINTS.GetManagerVotings + '?UserId=' + userId,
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

    return {
        getUsersData,
        getUserData,
        getFilteredUsersData,
        getEnvoysData,
        getRolesData,
        getVotesData,
        setUserRole,
        getManagementPeople,
        getManagerVotings,
        getVoteResultsData,
        getVoteCandidatesData,
        sendVote,
    };
};
export default useData;
