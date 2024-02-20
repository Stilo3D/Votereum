using Votereum.Models;
using Votereum.Models.Responses;
using Votereum.Models.Responses.Sessions;
using Votereum.Models.Responses.Votings;

namespace Votereum.Services.Interfaces
{
    public interface ISessionService
    {
        SessionResponse GetSession(int UserId, int SessionId);
        SessionResponse GetCurrentSession(int UserId);
        Task<SessionsResponse> GetSessions(int UserId);
        VotingProcedureResponse GetSessionForEdit(int UserId,int SessionId);
        SessionVotingsResponse GetSessionVotings(int UserId, int SessionId);
        SessionDatesResponse GetSessionDates(int SessionId);
        Task<ActiveSessionVotingsResponse> GetActiveSessionVotings(int UserId, int SessionId);
        Task<PresentEnvoysResponse> GetPresentEnvoys(int UserId, int SessionId);
        Task<BasicResponse> ConfirmPresence(int UserId, int SessionId);
        Task<BasicResponse> InsertSession(string Name, string Description, int ManagerId);
        BasicResponse UpdateSession(int UserId, int UpdateVotingId, string Name, string Description, int ManagerId);
        Task<SessionVotingResponse> GetSessionVoting(int UserId, int VotingId);
        Task<BasicResponse> InsertSessionVoting(int UserId, int SessionId, int TypeId, int Order, string Name, string Description, string?[] ListOptions, int? OptionsNumber);
        Task<BasicResponse> UpdateSessionVoting(int UserId, int UpdateVotingId, int SessionId, int TypeId, int Order, string Name, string Description, string?[] ListOptions, int? OptionsNumber);
        Task<BasicResponse> ChangeStatus(int UserId, int SessionId, int? StatusId);
        Task<BasicResponse> ChangeVotingStatus(int UserId, int VotingId, int? StatusId);
        ScheduleResponse GetSchedulePoints(int UserId, int SessionId, bool AllDates);
        BasicResponse AddSchedulePoint(int SessionId, int Order, string Content, int UserId);
        BasicResponse EditSchedulePoint(int Id, int SessionDateId, int Order, string Content, int UserId);
        BasicResponse DeleteSchedulePoint(int PointId, int UserId);
        BasicResponse DeleteSessionDate(int SessionDateId, int UserId);
        Task<BasicResponse> Vote(int UserId, int VotingId, int OptionNumber);
        Task<BasicResponse> VoteInListVoting(int UserId, int VotingId, int[] OptionIds);
        Task<BasicResponse> AddDates(string[] Dates, int SessionId, int? UserId);
        Task<PDFResponse> GetPDFResults(int UserId, int VotingId);
        Task AddAttedance(int SessionId, int amountEnvoys);
    }
}
