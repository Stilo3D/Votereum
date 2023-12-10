using Votereum.Models.Responses;
using Votereum.Models.Responses.Votings;

namespace Votereum.Services.Interfaces
{
    public interface ISessionService
    {
        SessionResponse GetSession(int UserId, int SessionId);
        Task<SessionsResponse> GetSessions();
        VotingProcedureResponse GetSessionForEdit(int UserId,int SessionId);
        Task<BasicResponse> InsertSession(string Name, string Description, int ManagerId);
        BasicResponse UpdateSession(int UserId, int UpdateVotingId, string Name, string Description, int ManagerId);
        SessionVotingsResponse GetSessionVotings(int UserId, int SessionId);
        SessionVotingResponse GetSessionVoting(int UserId, int VotingId);
        Task<BasicResponse> InsertSessionVoting(int UserId, int SessionId, int TypeId, int Order, string Name, string Description);
        BasicResponse UpdateSessionVoting(int UserId, int UpdateVotingId, int SessionId, int TypeId, int Order, string Name, string Description);
        BasicResponse ChangeStatus(int UserId, int SessionId, int? StatusId);
    }
}
