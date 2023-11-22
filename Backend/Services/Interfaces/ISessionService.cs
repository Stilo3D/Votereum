using Votereum.Models.Responses;

namespace Votereum.Services.Interfaces
{
    public interface ISessionService
    {
        Task<BasicResponse> InsertSession(string Name, string Description, int ManagerID);
        BasicResponse UpdateSession(int UpdateVoteID, string Name, string Description, int ManagerID);
        SessionResponse GetSession(int SessionId);
        Task<SessionsResponse> GetSessions();
        VotingProcedureResponse GetSessionForEdit(int SessionId);
        SessionVotingsResponse GetSessionVotings(int SessionId);
        SessionVotingResponse GetSessionVoting(int VotingId);
        Task<BasicResponse> InsertSessionVoting(int SessionId, int TypeID, int Order, string Name, string Description);
        BasicResponse UpdateSessionVoting(int UpdateVotingID, int SessionId, int TypeID, int Order, string Name, string Description);
        BasicResponse ChangeStatus(int SessionId, int? StatusId);
    }
}
