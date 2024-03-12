export interface ISessionData {
    id: number;
    name: string;
    description: string;
    statusId: number;
    statusName: string;
    dates: string[];
    userIsPresent: boolean;
    newestDate: Date;
    isEnvoy: boolean;
}
