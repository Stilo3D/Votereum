import { IVoteResult } from './IVoteResult';

export interface ISessionVotingsData {
    id: number;
    name: string;
    description: string;
    statusId: number;
    order: number;
    sessionId: number;
    typeID: number;
    results: IVoteResult[];
}
