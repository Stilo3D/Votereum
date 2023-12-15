/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IServerResponse<T = unknown> {
    succeed: boolean;
    data?: T;
    message?: string | any;
    errorCode?: string;
}
