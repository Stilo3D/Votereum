using Votereum.Models.Responses;
using Votereum.Models.Responses.Data;

namespace Votereum.Services.Interfaces
{
    public interface IVotingService
    {
        Task<VotesResponse> GetUserVotes(int UserId);
        VotesResponse GetManagerUserVotes(int UserId);
        Task<BasicResponse> InsertVotes(string Name, string Description, int TypeId, int UserManageID);
        BasicResponse UpdateVotes(int UpdateVoteID, string Name, string Description, int TypeID, int UserManageID, DateTime StartDate, DateTime EndDate);
        Task<BasicResponse> AddCandidates(List<string> candidates);
        Task<BasicResponse> Vote(int VoteId, int UserId, int CandidateNumber);
        //Task<CandidatesResponse> GetVoteCandidates(int VoteId);
        //Task<VoteResultsResponse> GetVoteResults(int VoteId);
    }
}
