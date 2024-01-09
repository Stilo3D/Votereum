export interface IUpdateVotingProcedure {
    VotingId: number | undefined;
    Title: string;
    Description: string;
    StartDate: Date | null;
    EndDate: Date | null;
}
