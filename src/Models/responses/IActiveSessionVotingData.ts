import { IVoteResult } from './IVoteResult';

export interface IActiveSessionVotingData {
    id: number;
    name: string;
    description: string;
    typeId: number;
    typeName: string;
    statusId: number;
    sessionId: number;
    isActive: boolean;
    isNext: boolean;
    order: number;
    voted: boolean;
    votesNumber: number;
    results: IVoteResult[];
}
