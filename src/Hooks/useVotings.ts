import { IServerResponse } from '../Models/IServerResponse';
import axiosAuth from '../Setup/axios/AuthInstance';
import { ENDPOINTS } from '../utils/consts';
import { parseApiErrors } from '../utils/parseAPIErrors';

const useVotings = () => {
    const getVoting = async (
        type: number,
        id: number
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetVoting + '?TypeId=' + type + '&VotingId=' + id
            );
            const rawData = response.data;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };
    const getVotings = async (): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(ENDPOINTS.GetUserVotings);
            const rawData = response.data;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const getVotingResults = async (id: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetVotingResults + '?votingId=' + id
            );
            const rawData = response.data;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const getVotingsByType = async (id: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetVotingsByType + '?VotingType=' + id
            );
            const rawData = response.data;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const openVoting = async (id?: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.OpenVoting + '?VotingId=' + id
            );

            return { succeed: true, message: response.data.message };
        } catch (error) {
            return parseApiErrors(error);
        }
    };
    const closeVoting = async (id?: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.CloseVoting + '?VotingId=' + id
            );

            return { succeed: true, message: response.data.message };
        } catch (error) {
            return parseApiErrors(error);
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
