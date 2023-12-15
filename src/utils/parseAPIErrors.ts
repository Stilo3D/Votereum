import axios, { AxiosError } from 'axios';
import { IServerResponse } from '../Models/IServerResponse';
import { IAxiosResponse } from '../Models/responses/IAxiosResponse';

export const parseApiErrors = <T>(error: unknown): IServerResponse<T> => {
    if (axios.isAxiosError(error)) {
        const err = error as AxiosError<IAxiosResponse>;
        return {
            succeed: false,
            message:
                err.response !== undefined
                    ? err.response.data.message
                    : 'Coś poszło nie tak. Spróbuj ponownie.',
        };
    } else
        return {
            succeed: false,
            message: 'Coś poszło nie tak. Spróbuj ponownie.',
        };
};
