using Votereum.Models;
using Votereum.Models.Responses;
using Votereum.Models.Responses.Data;

namespace Votereum.Services.Interfaces
{
    public interface IVotingService
    {
        Task<VotingsResponse> GetUserVotings(int UserId);
        VotingsResponse GetManagerUserVotings(int UserId);
        Task<BasicResponse> InsertVoting(string Name, string Description, int TypeId, int UserManageID);
        BasicResponse UpdateVoting(int UpdateVoteID, string Name, string Description, int TypeID, int UserManageID, DateTime StartDate, DateTime EndDate);
        Task<BasicResponse> Vote(int VoteId, int UserId, int CandidateNumber);
        Task<VotingsResponse> GetVotingsByType(int VotingType);
        Task<SessionsResponse> GetSessions();
    }
}
