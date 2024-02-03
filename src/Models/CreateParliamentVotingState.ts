export interface ICreateParliamentVotingState {
    Session: string | number;
    VotingType: number;
    Order: number;
    Title: string;
    Description: string;
    IdUpdate?: number;
    ListOptions?: string[] | null;
    OptionsNumber?: number;
}
