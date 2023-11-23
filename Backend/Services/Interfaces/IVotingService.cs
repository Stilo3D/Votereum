using Votereum.Models;
using Votereum.Models.Responses;
using Votereum.Models.Responses.Data;

namespace Votereum.Services.Interfaces
{
    public interface IVotingService
    {
        VotingProcedureResponse GetVoting(int UserId, int VotingId);
        Task<VotingsResponse> GetUserVotings(int UserId);
        VotingsResponse GetManagerUserVotings(int UserId);
        Task<BasicResponse> InsertVoting(string Name, string Description, int TypeId, int ManagerID);
        BasicResponse UpdateVoting(int UserId, int UpdateVoteID, string Name, string Description, int ManagerID);
        Task<BasicResponse> AddCandidates(int UserId, List<string> candidates);
        Task<BasicResponse> Vote(int VoteId, int UserId, int CandidateNumber);
        Task<VotingsResponse> GetVotingsByType(int VotingType);
    }
}
