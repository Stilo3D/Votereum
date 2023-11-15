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
    }
}
