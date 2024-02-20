import { IServerResponse } from '../Models/IServerResponse';
import axiosAuth from '../Setup/axios/AuthInstance';
import { ENDPOINTS } from '../utils/consts';
import { parseApiErrors } from '../utils/parseAPIErrors';

const useSessions = () => {
    const getSessions = async () => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetSessionsParliament
            );
            return response.data.sessions;
        } catch (error) {
            return parseApiErrors(error);
        }
    };
    const getSession = async (id: number) => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetSession + '?SessionId=' + id
            );
            return response.data;
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const getCurrentSession = async (): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(ENDPOINTS.GetCurrentSession);
            const rawData = response.data;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const getSessionVoting = async (id: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetSessionVoting + '?VotingId=' + id
            );
            const rawData = response.data;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };
    const getSessionVotings = async (id: number) => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetSessionVotings + '?SessionId=' + id
            );
            return response.data.votings;
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const getSessionDates = async (id: number) => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetSessionDates + '?SessionId=' + id
            );
            return response.data.sessionDates;
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const getActiveSessionVotings = async (id: number) => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetActiveSessionVotings + '?SessionId=' + id
            );
            return response.data;
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const getPresentEnvoysList = async (id: number) => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetPresentEnvoys + '?SessionId=' + id
            );
            return response.data;
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const confirmPresence = async (id: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(ENDPOINTS.ConfirmPresence, {
                SessionId: id,
            });
            const rawData = await response.data.message;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const setSessionStatus = async (
        sessionId: number,
        statusId: number | null
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(ENDPOINTS.SetSessionStatus, {
                SessionId: sessionId,
                StatusId: statusId,
            });
            const rawData = await response.data.message;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const setSessionVotingStatus = async (
        votingId: number,
        statusId: number | null
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.SetSessionVotingStatus,
                {
                    VotingId: votingId,
                    StatusId: statusId,
                }
            );
            const rawData = await response.data.message;
            return { succeed: true, data: rawData };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const getSchedule = async (id: number, allDates: boolean) => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetSchedule +
                    '?SessionId=' +
                    id +
                    '&AllDates=' +
                    allDates
            );
            return response.data.schedulePoints;
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const deleteSchedulePoint = async (
        id: number
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.delete(
                ENDPOINTS.DeleteSchedulePoint + '?PointId=' + id
            );
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            return parseApiErrors(error);
        }
    };
    const deleteSessionDate = async (id: number): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.delete(
                ENDPOINTS.DeleteSessionDate + '?SessionDateId=' + id
            );
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const getPDF = async (id: number) => {
        try {
            const response = await axiosAuth.get(
                ENDPOINTS.GetPdfResults + '?VotingId=' + id,
                {
                    responseType: 'arraybuffer',
                }
            );

            const url = window.URL.createObjectURL(new Blob([response.data]));

            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'Wyniki Głosowania ' + id + '.pdf');
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();

            window.URL.revokeObjectURL(url);
            document.body.removeChild(link);
        } catch (error) {
            return parseApiErrors(error);
        }
    };
    return {
        getSessions,
        getSession,
        getCurrentSession,
        getSessionVoting,
        getSessionVotings,
        getSessionDates,
        getActiveSessionVotings,
        getPresentEnvoysList,
        confirmPresence,
        setSessionStatus,
        setSessionVotingStatus,
        getSchedule,
        deleteSchedulePoint,
        deleteSessionDate,
        getPDF,
    };
};

export default useSessions;
