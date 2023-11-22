using Votereum.Models;
using Votereum.Models.Responses;
using Votereum.Models.Responses.Data;

namespace Votereum.Services.Interfaces
{
    public interface IVotingService
    {
        VotingData GetVoting(int VotingId);
        Task<VotingsResponse> GetUserVotings(int UserId);
        VotingsResponse GetManagerUserVotings(int UserId);
        Task<BasicResponse> InsertVoting(string Name, string Description, int TypeId, int UserManageID);
        BasicResponse UpdateVoting(int UpdateVoteID, string Name, string Description, int UserManageID);
        Task<BasicResponse> AddCandidates(string[] Candidates, int UserId);
        Task<BasicResponse> Vote(int VoteId, int UserId, int CandidateNumber);
        Task<VotingsResponse> GetVotingsByType(int VotingType);
        Task<SessionsResponse> GetSessions();
    }
}
