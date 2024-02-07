import { IServerResponse } from '../Models/IServerResponse';
import axiosAuth from '../Setup/axios/AuthInstance';
import { ENDPOINTS } from '../utils/consts';
import { ISetRole } from '../Models/requests/ISetRole';
import { ISendVote } from '../Models/requests/ISendVote';
import { IUsersData } from '../Models/responses/IUsersData';
import { IPaginatedReq } from '../Models/requests/IPaginatedReq';
import { parseApiErrors } from '../utils/parseAPIErrors';
import { ISendVoteForSessionVoting } from '../Models/requests/ISendVoteForSessionVoting';

const useData = () => {
    const getUsersData = async (): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(ENDPOINTS.GetUsers);
            const rawData = response.data;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const getUserData = async (id: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetUser + '?UserId=' + id
            );
            const rawData: IUsersData = response.data;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const getFilteredUsersData = async (
        search: string,
        req: IPaginatedReq
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetSearchedPaginatedUsers +
                    '?search=' +
                    search +
                    '&pageNumber=' +
                    req.pageNumber +
                    '&pageSize=' +
                    req.pageSize
            );
            const rawData = response.data;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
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
                    req.pageSize
            );
            const rawData = response.data;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };
    const getRolesData = async (): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(ENDPOINTS.GetRoles);
            const rawData = response.data;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };
    const setUserRole = async (data: ISetRole): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(ENDPOINTS.SetUserRole, {
                userId: data.userId,
                roleId: data.roleId,
            });
            const rawData = await response.data.message;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const sendVote = async (data: ISendVote): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(ENDPOINTS.SendVote, {
                UserId: data.UserId,
                VotingId: data.VotingId,
                CandidateNumber: data.CandidateNr,
            });
            const rawData = await response.data.message;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const sendVoteForSessionVoting = async (
        data: ISendVoteForSessionVoting
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.SendVoteOnSessionVoting,
                {
                    UserId: data.UserId,
                    VotingId: data.VotingId,
                    OptionNumber: data.OptionNr,
                }
            );
            const rawData = await response.data.message;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const sendVoteForSessionListVoting = async (
        data: number[],
        votingId: number
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.SendVoteOnSessionListVoting,
                {
                    VotingId: votingId,
                    OptionIds: data,
                }
            );
            const rawData = await response.data.message;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const getManagementPeople = async (): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(ENDPOINTS.GetManagers);
            const rawData = response.data;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };
    const getManagerVotings = async () => {
        try {
            const response = await axiosAuth.get(ENDPOINTS.GetManagerVotings);
            return response.data.votings;
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    return {
        getUsersData,
        getUserData,
        getFilteredUsersData,
        getEnvoysData,
        getRolesData,
        setUserRole,
        getManagementPeople,
        getManagerVotings,
        sendVote,
        sendVoteForSessionListVoting,
        sendVoteForSessionVoting,
    };
};
export default useData;
