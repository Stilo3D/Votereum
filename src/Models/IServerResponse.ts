export interface IServerResponse<T = unknown> {
    succeed: boolean;
    data?: T;
    errorMessage?: string | any;
    errorCode?: string;
    //errors?: Record<string, IServerResponseError[]>;
}
