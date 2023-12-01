using Votereum.Models;
using Votereum.Models.Responses;
using Votereum.Models.Responses.Data;
using Votereum.Models.Responses.Votings;

namespace Votereum.Services.Interfaces
{
    public interface IVotingService
    {
        VotingProcedureResponse GetVoting(int UserId, int VotingId);
        Task<VotingsResponse> GetUserVotings(int UserId);
        VotingsResponse GetManagerUserVotings(int UserId);
        Task<BasicResponse> InsertVoting(string Name, string Description, int TypeId, int ManagerId);
        BasicResponse UpdateVoting(int UserId, int UpdateVoteId, string Name, string Description, int ManagerId);
        Task<BasicResponse> AddCandidates(string[] Candidates, int? UserId);
        Task<BasicResponse> Vote(int VoteId, int UserId, int CandidateNumber);
        Task<VotingsResponse> GetVotingsByType(int VotingType);
    }
}
