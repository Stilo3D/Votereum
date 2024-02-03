import { IVoteResult } from './IVoteResult';

export interface ISessionVotingsData {
    id: number;
    name: string;
    description: string;
    statusId: number;
    order: number;
    sessionId: number;
    typeId: number;
    optionsNumberToChoose?: number;
    results: IVoteResult[];
    listOptions?: string[];
}
