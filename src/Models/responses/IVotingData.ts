import { IVoteResult } from './IVoteResult';

export interface IVotingData {
    id: number;
    name: string;
    description: string;
    typeID: number;
    typeName: string;
    isVoted: boolean;
    startDate: Date;
    endDate: Date;
    statusId: number;
    managerId?: number;
    results: IVoteResult[];
}
