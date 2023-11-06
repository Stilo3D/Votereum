import { IServerResponse } from '../Models/IServerResponse';
import { AxiosError } from 'axios';
import axiosAuth from '../Setup/axios/AuthInstance';
import { ENDPOINTS, LOCALSTORAGE } from '../utils/consts';
import { ICreateVoting } from '../Models/requests/ICreateVoting';

const putData = () => {
    const createVoting = async (
        data: ICreateVoting
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.CreateVoting,
                {
                    name: data.VotingTitle,
                    description: data.VotingDescription,
                    typeId: data.VotingType,
                    UserManageId: data.VotingMgmtPerson,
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
    const updateVoting = async (
        data: ICreateVoting
    ): Promise<IServerResponse> => {
        try {
            const response = await axiosAuth.post(
                ENDPOINTS.UpdateVoting,
                {
                    name: data.VotingTitle,
                    description: data.VotingDescription,
                    UserManageId: data.VotingMgmtPerson,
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
        createVoting,
        updateVoting,
    };
};
export default putData;
