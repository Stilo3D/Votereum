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
        private readonly IErrorService _errorService;

        public SessionService(VotereumContext context, IConfiguration configuration, IErrorService errorService)
        {
            _context = context;
            _configuration = configuration;
            _errorService = errorService;
        }

        public VotingProcedureResponse GetSession(int SessionId)
        {
            VotingProcedureResponse response;
            var session = _context.Sessions.Include(s => s.Status).Include(s => s.Manager).FirstOrDefault(session => session.Id == SessionId);
            if (session == null)
            {
                return _errorService.GetErrorResponse<VotingProcedureResponse>("Nie znaleziono posiedzenia", 404);
            }
            if (session.Status == null)
            {
                return _errorService.GetErrorResponse<VotingProcedureResponse>("Status jest nieprawidłowy", 404);
            }
            if (session.Manager == null)
            {
                return _errorService.GetErrorResponse<VotingProcedureResponse>("Manager o danym ID nie istnieje", 404);
            }

            response = new VotingProcedureResponse
            {
                Id = session.Id,
                Name = session.Name,
                Description = session.Description,
                TypeId = 2,
                ManagerId = session.ManagerId,
            };
            return response;
        }

        public async Task<SessionsResponse> GetSessions()
        {
            SessionsResponse response = new SessionsResponse();
            response.sessions = new List<SessionData>();
            var Sessions = _context.Sessions.Include(s => s.Status).Include(s => s.Manager).ToList();
            if (Sessions.Count() == 0)
            {
                return _errorService.GetErrorResponse<SessionsResponse>("Nie znaleziono żadnych posiedzeń", 404);
            }
            if (Sessions == null)
            {
                return _errorService.GetErrorResponse<SessionsResponse>("Nie znaleziono żadnych posiedzeń", 404);
            }
            foreach (var session in Sessions)
            {
                if (session.Status == null)
                {
                    return _errorService.GetErrorResponse<SessionsResponse>("Status jest nieprawidłowy", 404);
                }
                if (session.Manager == null)
                {
                    return _errorService.GetErrorResponse<SessionsResponse>("Manager o danym ID nie istnieje", 404);
                }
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
                    return _errorService.GetErrorResponse<BasicResponse>("Manager o danym ID nie istnieje", 404);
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
                return _errorService.GetErrorResponse<BasicResponse>("Wystąpił błąd", 500);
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
                    return _errorService.GetErrorResponse<BasicResponse>("Manager o danym ID nie istnieje", 404);
                }
                var session = _context.Sessions.FirstOrDefault(u => u.Id == UpdateVoteID);
                if (session == null)
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono posiedzenia", 404);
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
                return _errorService.GetErrorResponse<BasicResponse>("Wystąpił błąd", 500);
            }
        }
    }
}
