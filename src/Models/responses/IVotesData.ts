export interface IVotesData {
    id: number;
    name: string;
    description: string;
    typeID: number;
    typeName: string;
    isVoted: boolean;
    startDate: Date;
    endDate: Date;
    isExpire: boolean;
    isStarted: boolean;
}
