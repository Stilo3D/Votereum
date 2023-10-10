/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IServerResponse<T = unknown> {
    succeed: boolean;
    data?: T;
    message?: string;
    errorMessage?: string | any;
    errorCode?: string;
    //errors?: Record<string, IServerResponseError[]>;
}
