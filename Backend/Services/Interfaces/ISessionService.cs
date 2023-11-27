using Votereum.Models.Responses;

namespace Votereum.Services.Interfaces
{
    public interface ISessionService
    {
        SessionResponse GetSession(int UserId, int SessionId);
        Task<SessionsResponse> GetSessions();
        VotingProcedureResponse GetSessionForEdit(int UserId,int SessionId);
        Task<BasicResponse> InsertSession(string Name, string Description, int ManagerID);
        BasicResponse UpdateSession(int UserId, int UpdateVoteID, string Name, string Description, int ManagerID);
        SessionVotingsResponse GetSessionVotings(int UserId, int SessionId);
        SessionVotingResponse GetSessionVoting(int UserId, int VotingId);
        Task<BasicResponse> InsertSessionVoting(int UserId, int SessionId, int TypeID, int Order, string Name, string Description);
        BasicResponse UpdateSessionVoting(int UserId, int UpdateVotingID, int SessionId, int TypeID, int Order, string Name, string Description);
        BasicResponse ChangeStatus(int UserId, int SessionId, int? StatusId);
    }
}
