import { IActiveSessionVotingData } from './IActiveSessionVotingData';

export interface IActiveSessionVotingsData {
    votings: IActiveSessionVotingData[];
    presentEnvoysNumber: number;
    activeVoting: IActiveSessionVotingData;
    lastVoting: IActiveSessionVotingData;
}
