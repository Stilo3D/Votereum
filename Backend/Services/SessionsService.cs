using Microsoft.EntityFrameworkCore;
using System.Linq;
using Votereum.Data;
using Votereum.Models;
using Votereum.Models.Responses;
using Votereum.Models.Responses.Data;
using Votereum.Models.Responses.Votings;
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

        public SessionResponse GetSession(int UserId, int SessionId)
        {
            SessionResponse response;
            var session = _context.Sessions.Include(s => s.Status).Include(s => s.Manager).FirstOrDefault(session => session.Id == SessionId);
            if (session == null)
            {
                return _errorService.GetErrorResponse<SessionResponse>("Nie znaleziono posiedzenia", 404);
            }
            if (session.ManagerId != UserId)
            {
                var user = _context.Users.Include(u => u.Role).FirstOrDefault(u => u.Id == UserId);
                if (user.Role.Id != 1)
                    return _errorService.GetErrorResponse<SessionResponse>("Nie posiadasz uprawnień do tego posiedzenia", 403);
            }
            if (session.Status == null)
            {
                return _errorService.GetErrorResponse<SessionResponse>("Status jest nieprawidłowy", 404);
            }
            if (session.Manager == null)
            {
                return _errorService.GetErrorResponse<SessionResponse>("Manager o danym ID nie istnieje", 404);
            }

            response = new SessionResponse
            {
                Id = session.Id,
                Name = session.Name,
                Description = session.Description,
                StatusId = session.StatusId,
                StatusName = session.Status.Name,
                EndDate = session.DateTime,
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

        public VotingProcedureResponse GetSessionForEdit(int UserId, int SessionId)
        {
            VotingProcedureResponse response;
            var session = _context.Sessions.Include(s => s.Status).Include(s => s.Manager).FirstOrDefault(session => session.Id == SessionId);
            if (session == null)
            {
                return _errorService.GetErrorResponse<VotingProcedureResponse>("Nie znaleziono posiedzenia", 404);
            }
            if (session.ManagerId != UserId)
            {
                var user = _context.Users.Include(u => u.Role).FirstOrDefault(u => u.Id == UserId);
                if (user.Role.Id != 1)
                    return _errorService.GetErrorResponse<VotingProcedureResponse>("Nie posiadasz uprawnień do tego posiedzenia", 403);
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

        public async Task<BasicResponse> InsertSession(string Name, string Description, int ManagerId)
        {
            BasicResponse response = new();
            try
            {
                var manager = await _context.Users.FirstOrDefaultAsync(u => u.Id == ManagerId);
                if (manager == null)
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Manager o danym ID nie istnieje", 404);
                }
                var newSession = new SessionsParliament
                {
                    Name = Name,
                    Description = Description,
                    StatusId = 0,
                    ManagerId = ManagerId,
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

        public BasicResponse UpdateSession(int UserId, int UpdateVotingId, string Name, string Description, int ManagerId)
        {
            BasicResponse response = new();
            try
            {
                var manager = _context.Users.FirstOrDefault(u => u.Id == ManagerId);
                if (manager == null)
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Manager o danym ID nie istnieje", 404);
                }
                var session = _context.Sessions.FirstOrDefault(u => u.Id == UpdateVotingId);
                if (session == null)
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono posiedzenia", 404);
                }
                if (session.ManagerId != UserId)
                {
                    var user = _context.Users.Include(u => u.Role).FirstOrDefault(u => u.Id == UserId);
                    if (user.Role.Id != 1)
                        return _errorService.GetErrorResponse<BasicResponse>("Nie posiadasz uprawnień do tego posiedzenia", 403);
                }
                session.Name = Name;
                session.Description = Description;
                session.ManagerId = ManagerId;
                _context.SaveChanges();
                response.Message = "Posiedzenie zapisane pomyślnie!";
                return response; ;

            }
            catch (Exception ex)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Wystąpił błąd", 500);
            }
        }

        public SessionVotingsResponse GetSessionVotings(int UserId, int SessionId)
        {
            var session = _context.Sessions.Include(s => s.Status).Include(s => s.Manager).FirstOrDefault(session => session.Id == SessionId);
            if (session == null)
            {
                return _errorService.GetErrorResponse<SessionVotingsResponse>("Nie znaleziono posiedzenia", 404);
            }
            if (session.ManagerId != UserId)
            {
                return _errorService.GetErrorResponse<SessionVotingsResponse>("Nie posiadasz uprawnień do tego posiedzenia", 403);
            }
            if (session.Status == null)
            {
                return _errorService.GetErrorResponse<SessionVotingsResponse>("Status jest nieprawidłowy", 404);
            }
            if (session.Manager == null)
            {
                return _errorService.GetErrorResponse<SessionVotingsResponse>("Manager o danym ID nie istnieje", 404);
            }
            var votings = _context.ParlamentVotings.Where(v => v.SessionId == SessionId).ToList().OrderBy(v => v.Order);
            if (votings == null)
            {
                return _errorService.GetErrorResponse<SessionVotingsResponse>("Nie znaleziono żadnych głosowań", 404);
            }
            SessionVotingsResponse response = new();
            response.votings = new List<ParliamentVotingData>();
            foreach (var voting in votings)
            {
                response.votings.Add(new ParliamentVotingData
                {
                    Id = voting.Id,
                    Name = voting.Name,
                    Description = voting.Description,
                    TypeId = voting.TypeId,
                    Order = voting.Order,
                    //TypeName = voting.Type.Name,
                    EndDate = voting.EndDate,
                });
            }
            return response;
        }

        public SessionVotingResponse GetSessionVoting(int UserId, int VotingId)
        {
            SessionVotingResponse response = new();
            var voting = _context.ParlamentVotings.Include(v => v.Type).FirstOrDefault(vote => vote.Id == VotingId);
            var session = _context.Sessions.FirstOrDefault(s => s.Id == voting.SessionId);
            if (session != null)
            {
                if (session.ManagerId != UserId)
                {
                    return _errorService.GetErrorResponse<SessionVotingResponse>("Nie posiadasz uprawnień do tego posiedzenia", 403);
                }
            }
            else
            {
                return _errorService.GetErrorResponse<SessionVotingResponse>("Nie znaleziono posiedzenia", 404);
            }
            if (voting == null)
            {
                return _errorService.GetErrorResponse<SessionVotingResponse>("Nie znaleziono głosowania", 404);
            }
            if (voting.Type == null)
            {
                return _errorService.GetErrorResponse<SessionVotingResponse>("Nie znaleziono typu głosowania", 404);
            }
            response.session = new ParliamentVotingData
            {
                Id = voting.Id,
                Name = voting.Name,
                Description = voting.Description,
                TypeId = voting.TypeId,
                SessionId = voting.SessionId,
                Order = voting.Order,
            };
            return response;
        }

        public async Task<BasicResponse> InsertSessionVoting(int UserId, int SessionId, int TypeId, int Order, string Name, string Description)
        {
            BasicResponse response = new BasicResponse();
            var session = _context.Sessions.FirstOrDefault(s => s.Id == SessionId);
            var type = _context.VotingTypes.FirstOrDefault(t => t.Id == TypeId);
            if (session == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono posiedzenia", 404);
            }
            if (session.ManagerId != UserId)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nie posiadasz uprawnień do tego posiedzenia", 403);
            }
            if (type == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono typu głosowania", 404);
            }
            if (Order < 1)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Numer głosowania musi być większy od 0", 400);
            }
            if (_context.ParlamentVotings.Any(pv => pv.SessionId == SessionId && pv.Order == Order))
            {
                var votings = _context.ParlamentVotings.Where(pv => pv.SessionId == SessionId & pv.Order >= Order).ToList();
                foreach (var voting in votings)
                {
                    voting.Order++;
                }
            }
            _context.ParlamentVotings.Add(new ParliamentVoting { SessionId = SessionId, TypeId = TypeId, Order = Order, Name = Name, Description = Description });
            _context.SaveChanges();
            response.Message = " Dodano głosowanie pomyślnie!";
            return response;
        }
        public BasicResponse UpdateSessionVoting(int UserId, int UpdateVotingId, int SessionId, int TypeId, int Order, string Name, string Description)
        {
            BasicResponse response = new BasicResponse();
            var session = _context.Sessions.FirstOrDefault(s => s.Id == SessionId);
            if (session == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono posiedzenia", 404);
            }
            if (session.ManagerId != UserId)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nie posiadasz uprawnień do tego posiedzenia", 403);
            }

            var voting = _context.ParlamentVotings.FirstOrDefault(pv => pv.Id == UpdateVotingId);
            if (voting == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono głosowania", 404);
            }

            var votingWithNewOrder = _context.ParlamentVotings.FirstOrDefault(pv => pv.Order == Order);
            int lastOrder = voting.Order;
            if (votingWithNewOrder != null)
            {
                votingWithNewOrder.Order = lastOrder;
            }
            voting.SessionId = SessionId;
            voting.Order = Order;
            voting.Name = Name;
            voting.Description = Description;
            voting.TypeId = TypeId;
            _context.SaveChanges();
            response.Message = "Głosowanie zapisane pomyślnie!";
            return response;
        }

        public BasicResponse ChangeStatus(int UserId, int SessionId, int? StatusId)
        {
            BasicResponse response = new BasicResponse();
            SessionStatuses status = null;
            var session = _context.Sessions.Include(s => s.Status).FirstOrDefault(s => s.Id == SessionId);
            if (session == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono posiedzenia", 404);
            }
            if (session.ManagerId != UserId)
            {
                return _errorService.GetErrorResponse<SessionResponse>("Nie posiadasz uprawnień do tego posiedzenia", 403);
            }
            if (StatusId != null)
            {
                status = _context.SessionStatuses.FirstOrDefault(ss => ss.Id == StatusId);
                if (status == null)
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Podano nieprawidłowy status", 404);
                }
            }
            int newStatusId = status != null ? status.Id : ++session.StatusId;
            var newStatus = _context.SessionStatuses.FirstOrDefault(ss => ss.Id == newStatusId);
            if (newStatus == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nowy status jest nieprawidłowy", 404);
            }
            session.StatusId = newStatusId;
            _context.SaveChanges();
            response.Message = "Status został zmieniony";
            return response;

        }
    }
}
