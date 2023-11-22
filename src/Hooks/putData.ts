import { IServerResponse } from '../Models/IServerResponse';
import { AxiosError } from 'axios';
import axiosAuth from '../Setup/axios/AuthInstance';
import { ENDPOINTS, LOCALSTORAGE } from '../utils/consts';
import { ICreateVotingProcedure } from '../Models/requests/ICreateVotingProcedure';

const putData = () => {
    const createVotingProcedure = async (
        data: ICreateVotingProcedure
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.CreateVoting,
                {
                    TypeID: data.Type,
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
                    TypeID: data.Type,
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
    return {
        createVotingProcedure,
        updateVotingProcedure,
    };
};
export default putData;
