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
    forVotesNumber?: number;
    againstVotesNumber?: number;
    abstainVotesNumber?: number;
    listVotingResults?: listVotingResults[];
    listOptions?: string[];
    optionsNumberToChoose?: number;
}

interface listVotingResults {
    optionNr: number;
    votes: number;
}
