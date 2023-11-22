using Votereum.Models.Responses;

namespace Votereum.Services.Interfaces
{
    public interface ISessionService
    {
        Task<BasicResponse> InsertSession(string Name, string Description, int ManagerID);
        BasicResponse UpdateSession(int UpdateVoteID, string Name, string Description, int ManagerID);
        VotingProcedureResponse GetSession(int SessionId);
        Task<SessionsResponse> GetSessions();
    }
}
