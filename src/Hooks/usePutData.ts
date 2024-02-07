import { IServerResponse } from '../Models/IServerResponse';
import axiosAuth from '../Setup/axios/AuthInstance';
import { ENDPOINTS } from '../utils/consts';
import { ICreateVotingProcedure } from '../Models/requests/ICreateVotingProcedure';
import { ICreateParliamentVotingState } from '../Models/CreateParliamentVotingState';
import { IUpdateVotingProcedure } from '../Models/requests/IUpdateVotingProcedure';
import { parseApiErrors } from '../utils/parseAPIErrors';
import { ICreateSchedulePointState } from '../Models/CreateSchedulePointState';
import { ISessionUpdateData } from '../Models/responses/ISessionUpdateData';

const usePutData = () => {
    const createVotingProcedure = async (
        data: ICreateVotingProcedure
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(ENDPOINTS.CreateVoting, {
                TypeId: data.Type,
                Name: data.Title,
                Description: data.Description,
                ManagerId: data.MgmtPerson,
            });
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            return parseApiErrors(error);
        }
    };
    const updateVotingProcedure = async (
        data: ICreateVotingProcedure
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(ENDPOINTS.UpdateVoting, {
                TypeId: data.Type,
                Name: data.Title,
                Description: data.Description,
                ManagerId: data.MgmtPerson,
                UpdateId: data.IdUpdate,
            });
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            return parseApiErrors(error);
        }
    };
    const updateSessionAsManager = async (
        data: ISessionUpdateData
    ): Promise<IServerResponse> => {
        try {
            console.log(data);
            const response = await axiosAuth.post(
                ENDPOINTS.UpdateSessionAsManager,
                {
                    Name: data.name,
                    Description: data.description,
                    ManagerId: data.managerId,
                    UpdateId: data.updateId,
                }
            );
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            return parseApiErrors(error);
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
                }
            );
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            return parseApiErrors(error);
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
                    ListOptions: data.ListOptions,
                    OptionsNumber: data.OptionsNumber,
                }
            );
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            return parseApiErrors(error);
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
                    ListOptions: data.ListOptions,
                    OptionsNumber: data.OptionsNumber,
                }
            );
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            return parseApiErrors(error);
        }
    };
    const addCandidates = async (data: string[]): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(ENDPOINTS.AddCandidates, {
                candidatesList: data,
            });
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const addDatesToSession = async (
        data: string[],
        sessionId: number
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(ENDPOINTS.AddSessionDates, {
                Dates: data,
                SessionId: sessionId,
            });
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const addEditSchedulePoint = async (
        data: ICreateSchedulePointState
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.AddEditSchedulePoint,
                {
                    Id: data.Id,
                    SessionDateId: data.SessionDateId,
                    Order: data.Order,
                    Content: data.Content,
                }
            );
            const message = await response.data.message;
            return { succeed: true, message: message };
        } catch (error) {
            return parseApiErrors(error);
        }
    };
    return {
        createVotingProcedure,
        updateVotingProcedure,
        addCandidates,
        addDatesToSession,
        createParliamentVoting,
        updateVotingProcedureAsManager,
        updateParliamentVoting,
        addEditSchedulePoint,
        updateSessionAsManager,
    };
};
export default usePutData;
