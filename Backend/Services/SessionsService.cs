using Microsoft.EntityFrameworkCore;
using Votereum.Data;
using Votereum.Models;
using Votereum.Models.Responses;
using Votereum.Models.Responses.Data;
using Votereum.Services.Interfaces;

namespace Votereum.Services
{
    public class SessionService : ISessionService
    {
        private readonly VotereumContext _context;
        private readonly IConfiguration _configuration;

        public SessionService(VotereumContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        public VotingProcedureResponse GetSession(int SessionId)
        {
            VotingProcedureResponse response;
            var session = _context.Sessions.FirstOrDefault(session => session.Id == SessionId);
            if (session != null)
            {
                response = new VotingProcedureResponse
                {
                    Id = session.Id,
                    Name = session.Name,
                    Description = session.Description,
                    TypeID = 2,
                    ManagerId = session.ManagerId,
                };
            }
            else return null;
            return response;
        }

        public async Task<SessionsResponse> GetSessions()
        {
            SessionsResponse response = new SessionsResponse();
            response.sessions = new List<SessionData>();
            var Sessions = _context.Sessions.ToList();
            foreach (var session in Sessions)
            {
                response.sessions.Add(new SessionData
                {
                    Id = session.Id,
                    Name = session.Name,
                    Description = session.Description,
                    StatusId = session.StatusId,
                    DateTime = session.DateTime,
                });
            }
            return response;
        }

        public async Task<BasicResponse> InsertSession(string Name, string Description, int ManagerID)
        {
            BasicResponse response = new();
            try
            {
                var manager = await _context.Users.FirstOrDefaultAsync(u => u.Id == ManagerID);
                if (manager == null)
                {
                    response.Message = "Manager nie istnieje";
                    response.errorCode = 404;
                }
                var newSession = new SessionsParliament
                {
                    Name = Name,
                    Description = Description,
                    StatusId = 0,
                    ManagerId = ManagerID,
                    DateTime = DateTime.UtcNow.AddDays(2),
                };
                _context.Sessions.Add(newSession);
                _context.SaveChanges();
                response.Message = "Posiedzenie utworzone pomyślnie!";
                return response;

            }
            catch (Exception ex)
            {
                response.Message = "Wystąpił błąd";
                response.ErrorMessage = "Wystąpił błąd";
                response.errorCode = 500;
                return response;
            }
        }

        public BasicResponse UpdateSession(int UpdateVoteID, string Name, string Description, int ManagerID)
        {
            BasicResponse response = new();
            try
            {
                var manager = _context.Users.FirstOrDefault(u => u.Id == ManagerID);
                if (manager == null)
                {
                    response.Message = "Manager nie istnieje";
                    response.errorCode = 404;
                    return response;
                }
                var session = _context.Sessions.FirstOrDefault(u => u.Id == UpdateVoteID);
                if (session == null)
                {
                    response.Message = "Nie znaleziono posiedzenia";
                    response.errorCode = 404;
                    return response;
                }
                session.Name = Name;
                session.Description = Description;
                session.ManagerId = ManagerID;
                _context.SaveChanges();
                response.Message = "Posiedzenie zapisane pomyślnie!";
                return response; ;

            }
            catch (Exception ex)
            {
                response.Message = "Wystąpił błąd";
                response.ErrorMessage = "Wystąpił błąd";
                response.errorCode = 500;
                return response;
            }
        }
    }
}
