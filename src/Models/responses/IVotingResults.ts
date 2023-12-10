import { IVoteResult } from './IVoteResult';

export interface IVotingResults {
    name: string;
    startDate: Date;
    endDate: Date;
    results: IVoteResult[];
}
