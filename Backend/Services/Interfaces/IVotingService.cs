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
        Task<BasicResponse> OpenVoting(int UserId, int VotingId);
        Task<BasicResponse> CloseVoting(int UserId, int VotingId);
        BasicResponse UpdateVoting(int UserId, int UpdateVoteID, string Name, string Description, int ManagerID);
        BasicResponse UpdateVotingAsManager(int UserId, int VotingId, string Name, string Description, DateTime StartDate, DateTime EndDate);
        Task<BasicResponse> AddCandidates(string[] Candidates, int? UserId);
        Task<BasicResponse> Vote(int VoteId, int UserId, int CandidateNumber);
        Task<VotingsResponse> GetVotingsByType(int VotingType);
        Task<VotingResults> GetVotingResults(int UserId, int VotingId);
    }
}
