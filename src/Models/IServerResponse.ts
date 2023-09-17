export interface IServerResponse<T = unknown> {
    succeed: boolean;
    data?: T;
    message?:string;
    errorMessage?: string | any;
    errorCode?: string;
    //errors?: Record<string, IServerResponseError[]>;
}
