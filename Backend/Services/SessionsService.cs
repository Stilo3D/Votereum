using Azure;
using Microsoft.ApplicationInsights.DataContracts;
using Microsoft.AspNetCore.Http;
using Microsoft.DotNet.Scaffolding.Shared;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using NBitcoin.Secp256k1;
using Nethereum.Hex.HexTypes;
using Org.BouncyCastle.Asn1.X509;
using Org.BouncyCastle.Ocsp;
using System.Globalization;
using System.Linq;
using Votereum.Data;
using Votereum.Models;
using Votereum.Models.Dtos;
using Votereum.Models.Responses;
using Votereum.Models.Responses.Data;
using Votereum.Models.Responses.Sessions;
using Votereum.Models.Responses.Votings;
using Votereum.Services.Interfaces;
using static Microsoft.ApplicationInsights.MetricDimensionNames.TelemetryContext;
using static System.Runtime.InteropServices.JavaScript.JSType;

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

        public SessionResponse GetCurrentSession(int UserId)
        {
            SessionResponse response = new();
            var session = _context.Sessions.Include(s => s.Status).FirstOrDefault(s => (s.StatusId > 0 && s.StatusId < 5));
            if (session == null)
            {
                return _errorService.GetErrorResponse<SessionResponse>("Brak aktualnego posiedzenia", 404);
            }
            var dates = _context.SessionDates.Where(sd => sd.SessionId == session.Id).Select(s => s.Date.ToString("dd MMMM yyyy")).ToList();
            var present = _context.EnvoysAttendance.Include(ea => ea.SessionDate).FirstOrDefault(ea => ea.EnvoyId == UserId && ea.SessionDate.Date.Equals(DateTime.Now.Date));
            response = new SessionResponse
            {
                Id = session.Id,
                Name = session.Name,
                Description = session.Description,
                StatusId = session.StatusId,
                StatusName = session.Status.Name,
                EndDate = session.DateTime,
                Dates = dates,
                UserIsPresent = present != null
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
            var votings = _context.SessionVotings.Where(v => v.SessionId == SessionId).ToList().OrderBy(v => v.Order);
            if (votings == null)
            {
                return _errorService.GetErrorResponse<SessionVotingsResponse>("Nie znaleziono żadnych głosowań", 404);
            }
            SessionVotingsResponse response = new();
            response.votings = new List<SessionVotingData>();
            foreach (var voting in votings)
            {
                response.votings.Add(new SessionVotingData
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

        public SessionDatesResponse GetSessionDates(int SessionId)
        {
            SessionDatesResponse response = new SessionDatesResponse();
            try
            {
                var dates = _context.SessionDates.Where(sd => sd.SessionId == SessionId && sd.Date >= DateTime.Now.Date).ToList();
                if (dates == null)
                {
                    return _errorService.GetErrorResponse<SessionDatesResponse>("Brak dat w przód dla posiedzenia", 404);
                }
                foreach (var date in dates)
                {
                    response.SessionDates.Add(new SessionDate
                    {
                        Id = date.Id,
                        Date = date.Date.ToString("dd/MM/yyyy", CultureInfo.InvariantCulture)
                    });
                }
            }
            catch (Exception ex)
            {

            }
            return response;

        }

        public ActiveSessionVotingsResponse GetActiveSessionVotings(int UserId, int SessionId)
        {
            var session = _context.Sessions.Include(s => s.Status).Include(s => s.Manager).FirstOrDefault(session => session.Id == SessionId);
            if (session == null)
            {
                return _errorService.GetErrorResponse<ActiveSessionVotingsResponse>("Nie znaleziono posiedzenia", 404);
            }
            if (session.Status == null)
            {
                return _errorService.GetErrorResponse<ActiveSessionVotingsResponse>("Status jest nieprawidłowy", 404);
            }
            var votings = _context.SessionVotings.Include(v => v.Type).Where(v => v.SessionId == SessionId).ToList().OrderBy(v => v.Order);
            if (votings == null)
            {
                return _errorService.GetErrorResponse<ActiveSessionVotingsResponse>("Nie znaleziono żadnych głosowań", 404);
            }
            ActiveSessionVotingsResponse response = new();
            response.Votings = new List<ActiveSessionVoting>();
            int NextOrder = 1;
            foreach (var voting in votings)
            {
                if (voting.StatusId == 2)
                    NextOrder = voting.Order + 1;
                var newVoting = new ActiveSessionVoting
                {
                    Id = voting.Id,
                    Name = voting.Name,
                    Description = voting.Description,
                    TypeId = voting.TypeId,
                    TypeName = voting.Type.Name,
                    StatusId = voting.StatusId,
                    SessionId = voting.SessionId,
                    Order = voting.Order,
                    IsActive = voting.StatusId == 1 ? true : false,
                    IsNext = voting.Order == NextOrder ? true : false,
                    Voted = false,
                    VotesNumber = _context.SessionVotingUsersVotes.Where(sv => sv.VotingId == voting.Id).Count(),
                };

                if (voting.StatusId == 1)
                {
                    var vote = _context.SessionVotingUsersVotes.FirstOrDefault(v => v.UserId == UserId && v.VotingId == voting.Id);
                    if (vote != null)
                    {
                        newVoting.Voted = true;
                    }
                    response.ActiveVoting = newVoting;
                }
                if (voting.StatusId == 2)
                {
                    response.LastVoting = newVoting;
                }

                response.Votings.Add(newVoting);
            }
            var presence = _context.EnvoysAttendance.Include(ea => ea.SessionDate).Where(ea => ea.SessionDate.Date.Equals(DateTime.Now.Date) && ea.SessionDate.SessionId == SessionId).ToList();
            var presenceCount = presence.Count();
            response.PresentEnvoysNumber = presenceCount;
            return response;
        }

        public async Task<PresentEnvoysResponse> GetPresentEnvoys(int UserId, int SessionId)
        {
            PresentEnvoysResponse response = new();
            var SessionDate = _context.SessionDates.Include(sd => sd.Session).FirstOrDefault(sd => sd.Date.Equals(DateTime.Now.Date) && sd.SessionId == SessionId);
            if (SessionDate == null)
            {
                return _errorService.GetErrorResponse<PresentEnvoysResponse>("Na dzisiejszy dzień nie są zaplanowane posiedzenia", 404);
            }
            var AttedanceEnvoysList = _context.EnvoysAttendance.Include(ae => ae.Envoy).Where(ae => ae.SessionDateId == SessionDate.Id).ToList();
            foreach (var attendance in AttedanceEnvoysList)
            {
                response.Envoys.Add(new PresentEnvoy
                {
                    Id = attendance.EnvoyId,
                    Name = attendance.Envoy.Name,
                    Surname = attendance.Envoy.Surname,
                });
            }
            response.NumberOfPresent = AttedanceEnvoysList.Count;
            response.IsQuorum = AttedanceEnvoysList.Count >= 231;
            return response;
        }

        public async Task<BasicResponse> ConfirmPresence(int UserId, int SessionId)
        {
            BasicResponse response = new();
            try
            {
                var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
                var session = _context.Sessions.FirstOrDefault(s => s.Id == SessionId);
                var SessionDate = _context.SessionDates.Include(sd => sd.Session).FirstOrDefault(sd => sd.Date.Equals(DateTime.Now.Date) && sd.SessionId == SessionId);
                if (session == null)
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono posiedzenia", 404);
                }
                if (user == null)
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Użytkownik nie istnieje", 404);
                }
                if (SessionDate == null)
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Na dzisiejszy dzień nie są zaplanowane posiedzenia", 404);
                }
                if (session.StatusId == 2 & !_context.EnvoysAttendance.Where(ae => ae.EnvoyId == UserId & ae.SessionDateId == SessionDate.Id).Any())
                {
                    _context.EnvoysAttendance.Add(new EnvoysAttendance
                    {
                        EnvoyId = UserId,
                        SessionDateId = SessionDate.Id,
                    });
                }
                _context.SaveChanges();
            }
            catch (Exception ex)
            {
                _errorService.GetErrorResponse<BasicResponse>(ex.Message, 500);
            }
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
                if (session.StatusId != 5)
                {
                    session.Name = Name;
                    session.Description = Description;
                    session.ManagerId = ManagerId;
                    _context.SaveChanges();
                    response.Message = "Posiedzenie zapisane pomyślnie!";
                    return response; ;
                }
                else return _errorService.GetErrorResponse<BasicResponse>("Nie można edytować zamkniętych posiedzeń", 400);

            }
            catch (Exception ex)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Wystąpił błąd", 500);
            }
        }

        public SessionVotingResponse GetSessionVoting(int UserId, int VotingId)
        {
            SessionVotingResponse response = new();
            var voting = _context.SessionVotings.Include(v => v.Type).FirstOrDefault(vote => vote.Id == VotingId);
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
            response.session = new SessionVotingData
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
            if (_context.SessionVotings.Any(pv => pv.SessionId == SessionId && pv.Order == Order))
            {
                var votings = _context.SessionVotings.Where(pv => pv.SessionId == SessionId & pv.Order >= Order).ToList();
                foreach (var voting in votings)
                {
                    voting.Order++;
                }
            }
            _context.SessionVotings.Add(new SessionVoting { SessionId = SessionId, TypeId = TypeId, Order = Order, Name = Name, Description = Description });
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

            var voting = _context.SessionVotings.FirstOrDefault(pv => pv.Id == UpdateVotingId);
            if (voting == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono głosowania", 404);
            }

            if (voting.StatusId != 2)
            {
                var votingWithNewOrder = _context.SessionVotings.FirstOrDefault(pv => pv.Order == Order);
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
            else return _errorService.GetErrorResponse<BasicResponse>("Nie można edytować zamkniętych głosowań", 400);
        }

        public BasicResponse ChangeStatus(int UserId, int SessionId, int? StatusId)
        {
            BasicResponse response = new BasicResponse();
            SessionStatuses status = null;
            var session = _context.Sessions.Include(s => s.Status).FirstOrDefault(s => s.Id == SessionId);
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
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
            if (user == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Użytkownik nie istnieje", 404);
            }
            int newStatusId = status != null ? status.Id : session.StatusId == 4 ? 1 : ++session.StatusId;
            var newStatus = _context.SessionStatuses.FirstOrDefault(ss => ss.Id == newStatusId);
            if (newStatus == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nowy status jest nieprawidłowy", 404);
            }
            session.StatusId = newStatusId;
            _context.SaveChanges();
            if (newStatusId == 2 && user.IsEnvoy == true)
            {
                ConfirmPresence(UserId, SessionId);
            }
            response.Message = "Status został zmieniony";
            return response;
        }

        public BasicResponse ChangeVotingStatus(int UserId, int VotingId, int? StatusId)
        {
            BasicResponse response = new BasicResponse();
            SessionVotingStatuses status = null;
            var voting = _context.SessionVotings.Include(s => s.Status).Include(s => s.Session).FirstOrDefault(s => s.Id == VotingId);
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            if (voting == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono głosowania", 404);
            }
            if (voting.Session.ManagerId != UserId)
            {
                return _errorService.GetErrorResponse<SessionResponse>("Nie posiadasz uprawnień do tego posiedzenia", 403);
            }
            if (StatusId != null)
            {
                status = _context.SessionVotingStatuses.FirstOrDefault(ss => ss.Id == StatusId);
                if (status == null)
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Podano nieprawidłowy status", 404);
                }
            }
            if (user == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Użytkownik nie istnieje", 404);
            }
            int newStatusId = status != null ? status.Id : ++voting.StatusId;
            var newStatus = _context.SessionStatuses.FirstOrDefault(ss => ss.Id == newStatusId);
            if (newStatus == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nowy status jest nieprawidłowy", 404);
            }
            voting.StatusId = newStatusId;
            _context.SaveChanges();
            response.Message = "Status został zmieniony";
            return response;
        }

        public ScheduleResponse GetSchedulePoints(int UserId, int SessionId)
        {
            ScheduleResponse response = new ScheduleResponse();
            try
            {
                var schedule = new List<SchedulePoint>();
                if (SessionId == 0)
                {
                    var query = _context.SchedulePoints
                        .Include(s => s.SessionDate)
                        .ThenInclude(sd=> sd.Session)
                        .Where(s => SessionId == 0 || s.SessionDate.SessionId == SessionId)
                        .OrderBy(s => s.SessionDate.Date)
                        .ThenBy(s => s.SessionDateId)
                        .ThenBy(s => s.Order)
                        .ToList();

                    int currentSessionDateId = -1;

                    foreach (var point in query)
                    {
                        if (point.SessionDateId != currentSessionDateId)
                        {
                            schedule.Add(new SchedulePoint
                            {
                                Content = point.SessionDate.Date.ToString("dd MMMM yyyy"),
                                Order = 0,
                                SessionDateId = 0,
                            });

                            currentSessionDateId = point.SessionDateId;
                        }
                        schedule.Add(point);
                    }
                }
                else
                {
                    schedule = _context.SchedulePoints.Include(s => s.SessionDate).ThenInclude(sd => sd.Session).Where(s => s.SessionDate.SessionId == SessionId && s.SessionDate.Date.Equals(DateTime.Now.Date)).OrderBy(s => s.Order).ToList();
                }


                if (!schedule.Any())
                {
                    return _errorService.GetErrorResponse<ScheduleResponse>("Nie znaleziono punktów harmonogramu dla dnia i posiedzenia", 404);
                }
                response.SchedulePoints = schedule;

                return response;
            }
            catch (Exception ex)
            {
                return _errorService.GetErrorResponse<ScheduleResponse>(ex.Message, 500);
            }
        }

        public BasicResponse AddSchedulePoint(int SessionDateId, int Order, string Content, int UserId)
        {
            BasicResponse response = new BasicResponse();
            try
            {
                var sessionDate = _context.SessionDates.Include(s => s.Session).FirstOrDefault(sd => sd.Id == SessionDateId);
                if (sessionDate != null)
                {
                    if (sessionDate.Session.ManagerId == UserId)
                    {
                        if (_context.SchedulePoints.Any(pv => pv.SessionDateId == SessionDateId && pv.Order == Order))
                        {
                            var points = _context.SchedulePoints.Where(pv => pv.SessionDateId == SessionDateId & pv.Order >= Order).ToList();
                            foreach (var point in points)
                            {
                                point.Order++;
                            }
                        }
                        _context.SchedulePoints.Add(new SchedulePoint
                        {
                            SessionDateId = SessionDateId,
                            Order = Order,
                            Content = Content,
                        });
                        _context.SaveChanges();
                        response.Message = "Punkt harmonogramu został dodany";
                        return response;
                    }
                    else
                    {
                        return _errorService.GetErrorResponse<BasicResponse>("Nie posiadasz uprawnień do tego posiedzenia", 403);
                    }
                }
                else
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono tego dnia posiedzenia", 404);
                }
            }
            catch (Exception ex)
            {
                return _errorService.GetErrorResponse<ScheduleResponse>(ex.Message, 500);
            }
        }

        public BasicResponse EditSchedulePoint(int Id, int SessionDateId, int Order, string Content, int UserId)
        {
            BasicResponse response = new BasicResponse();
            try
            {
                var point = _context.SchedulePoints.Include(p => p.SessionDate).ThenInclude(sd => sd.Session).FirstOrDefault(s => s.Id == Id);
                if (point != null)
                {
                    if (point.SessionDate.Session.ManagerId == UserId)
                    {
                        var conflictingPoint = _context.SchedulePoints.FirstOrDefault(pv => (pv.SessionDateId == point.SessionDateId || (pv.SessionDateId == SessionDateId && SessionDateId != point.SessionDateId)) && pv.Order == Order && pv.Id != Id);

                        if (conflictingPoint != null)
                        {
                            if (point.Order < Order)
                            {
                                var pointsToMove = _context.SchedulePoints.Where(pv => pv.SessionDateId == point.SessionDateId && pv.Order > point.Order && pv.Order <= Order).ToList();
                                foreach (var p in pointsToMove)
                                {
                                    p.Order--;
                                }
                            }
                            else if (point.Order > Order)
                            {
                                var pointsToMove = _context.SchedulePoints.Where(pv => pv.SessionDateId == point.SessionDateId && pv.Order < point.Order && pv.Order >= Order).ToList();
                                foreach (var p in pointsToMove)
                                {
                                    p.Order++;
                                }
                            }
                            else
                            {
                                var pointsToMove = _context.SchedulePoints.Where(pv => pv.SessionDateId == SessionDateId && pv.Order >= Order).ToList();
                                foreach (var p in pointsToMove)
                                {
                                    p.Order++;
                                }
                            }
                        }
                        point.Content = Content;
                        point.Order = Order;
                        point.SessionDateId = SessionDateId;
                        _context.SaveChanges();

                        response.Message = "Punkt harmonogramu został zaktualizowany";
                        return response;
                    }
                    else
                    {
                        return _errorService.GetErrorResponse<BasicResponse>("Nie posiadasz uprawnień do tego posiedzenia", 403);
                    }
                }
                else
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono posiedzenia", 404);
                }
            }
            catch (Exception ex)
            {
                return _errorService.GetErrorResponse<ScheduleResponse>(ex.Message, 500);
            }
        }

        public BasicResponse DeleteSchedulePoint(int PointId, int UserId)
        {
            BasicResponse response = new BasicResponse();
            try
            {
                var point = _context.SchedulePoints.Include(p => p.SessionDate).ThenInclude(s => s.Session).FirstOrDefault(s => s.Id == PointId);
                if (point == null)
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono punktu harmonogramu", 404);
                }
                if (point.SessionDate.Session.ManagerId == UserId)
                {
                    int removedOrder = point.Order;
                    _context.SchedulePoints.Remove(point);

                    foreach (var existPoint in _context.SchedulePoints.Where(p => p.Order > removedOrder))
                    {
                        existPoint.Order -= 1;
                    }

                    _context.SaveChanges();
                    response.Message = "Punkt harmonogramu został usunięty";
                    return response;
                }
                else
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Nie posiadasz uprawnień do tego punktu harmonogramu", 403);
                }
            }
            catch (Exception ex)
            {
                return _errorService.GetErrorResponse<ScheduleResponse>(ex.Message, 500);
            }
        }

        public BasicResponse DeleteSessionDate(int SessionDateId, int UserId)
        {
            BasicResponse response = new BasicResponse();
            try
            {
                var sessionDate = _context.SessionDates.Include(sd => sd.Session).FirstOrDefault(s => s.Id == SessionDateId);
                if (sessionDate == null)
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono daty posiedzenia", 404);
                }
                if (sessionDate.Session.ManagerId == UserId)
                {
                    _context.SessionDates.Remove(sessionDate);
                    _context.SaveChanges();
                    response.Message = "Data posiedzenia została usunięta";
                    return response;
                }
                else
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Nie posiadasz uprawnień do tej daty posiedzenia", 403);
                }
            }
            catch (Exception ex)
            {
                return _errorService.GetErrorResponse<ScheduleResponse>(ex.Message, 500);
            }
        }

        public async Task<BasicResponse> Vote(int UserId, int VotingId, int OptionNumber)
        {
            BasicResponse response = new BasicResponse();
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            var voting = _context.SessionVotings.FirstOrDefault(v => v.Id == VotingId);
            //var voteMethod = GetFunction("vote");
            //var account = GetAccount();
            if (voting == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Głosowanie nie istnieje", 404);
            }
            if (user.IsEnvoy == false && user.RoleId != 3)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nie masz uprawnień do oddania głosu w tym głosowaniu", 400);
            }
            if (_context.SessionVotingUsersVotes.Any(vu => vu.UserId == UserId && vu.VotingId == voting.Id))
            {
                return _errorService.GetErrorResponse<BasicResponse>("Głos został już oddany", 400);
            }
            //var transaction = await voteMethod.SendTransactionAndWaitForReceiptAsync(account.Address, new HexBigInteger(4000000), new HexBigInteger(0), null, new object[] { CandidateNumber });
            //if (transaction.Status.Value == new HexBigInteger(1))
            //{
            response.Message = "Zagłosowano pomyślnie";
            _context.SessionVotingUsersVotes.Add(new SessionVotingUsersVote { UserId = UserId, VotingId = VotingId });
            _context.SaveChangesAsync();
            //}
            //else
            //{
            //    return _errorService.GetErrorResponse<BasicResponse>("Wystąpił błąd podczas głosowania", 400);
            //}
            return response;
        }

        public async Task<BasicResponse> AddDates(string[] Dates, int SessionId, int? UserId)
        {
            BasicResponse response = new BasicResponse();
            try
            {
                string format = "dd/MM/yyyy";
                int validDate = 0;
                var session = _context.Sessions.FirstOrDefault(s => s.Id == SessionId);
                if (session == null)
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono posiedzenia", 404);
                }
                if (session.ManagerId != UserId)
                {
                    return _errorService.GetErrorResponse<BasicResponse>("Nie posiadasz uprawnien do tego posiedzenia", 403);
                }
                foreach (var date in Dates)
                {
                    var newDate = DateTime.ParseExact(date, format, System.Globalization.CultureInfo.InvariantCulture);
                    var existDate = _context.SessionDates.Where(ae => ae.Date == newDate && ae.SessionId == SessionId).Any();
                    if (!existDate)
                    {
                        _context.SessionDates.Add(new SessionDates { Date = newDate, SessionId = SessionId, IsActive = false });
                        validDate++;
                    }
                    else break;
                }
                _context.SaveChanges();
                if (Dates.Length == validDate)
                    response.Message = "Daty zostały dodane";
                else response.Message = $"Nie dodano {Dates.Length - validDate} dat(y) z powodu błędu";

            }
            catch (Exception ex)
            {
                response.Message = ex.Message;
                response.ErrorCode = 500;
            }
            return response;
        }
        public PDFResponse GetPDFResults(int UserId, int VotingId)
        {
            PDFResponse response = new();

            //Pobierane z blockchain///////////////////////////////////////////////////////////////////
            var list = new List<ResultDto>
            {
                new ResultDto { Name = "ZA", Result = 248, ResultType = "głosów" },
                new ResultDto { Name = "PRZECIW", Result = 194, ResultType = "głosów" },
                new ResultDto { Name = "WSTRZYMUJE SIĘ", Result = 18, ResultType = "głosów" }
            };

            var votesList = new List<(string, string)>();

            var users = _context.Users.Where(u => u.RoleId == 3 || u.IsEnvoy == true).ToList();
            int i = 0;
            for (i = 0; i < users.Count; i++)
            {
                if (i < 248)
                {
                    votesList.Add(new(users[i].Name + " " + users[i].Surname, "ZA"));
                }
                else if (i < 442)
                {
                    votesList.Add(new(users[i].Name + " " + users[i].Surname, "PRZECIW"));
                }
                else
                {
                    votesList.Add(new(users[i].Name + " " + users[i].Surname, "WSTRZYMUJĘ\nSIĘ"));
                }
            }
            ///////////////////////////////////////////////////////////////////////////////////////////

            var voting = _context.SessionVotings.Include(sv => sv.Session).ThenInclude(s => s.Manager).FirstOrDefault(sv => sv.Id == VotingId);
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            if (voting == null)
            {
                return _errorService.GetErrorResponse<PDFResponse>("Nie znaleziono głosowania", 404);
            }

            bool IsManager = user.Id == voting.Session.Manager.Id ? true : false;

            var dto = new PDFGenerateDto
            {
                VotingNumber = "Głosowanie nr " + voting.Order,
                Name = voting.Name,
                SessionName = voting.Session.Name,
                SessionDate = "Data Zakończenia: " + voting.EndDate.ToString(),
                OptionsHeader = "Wybór",
                ResultHeader = "Ilość Posłow",
                NamedColumn1 = "Osoba",
                NamedColumn2 = "Głos",
                Position = IsManager ? user.Position : null,
                Signature = IsManager ? user.Name + " " + user.Surname : null,
                IsPublic = true,
                Votes = votesList
            };
            response.pdfBytes = PDFGenerator.PDFGenerate(list, dto);
            return response;
        }

        public async Task AddAttedance(int SessionId, int amountEnvoys = 460)
        {
            try
            {
                var counter = 0;
                var envoys = _context.Users.Where(u => u.RoleId == 3 || u.IsEnvoy == true).ToList();
                var SessionDate = _context.SessionDates.Include(sd => sd.Session).FirstOrDefault(sd => sd.Date.Equals(DateTime.Now.Date) && sd.SessionId == SessionId);
                foreach (var envoy in envoys)
                {
                    if (!_context.EnvoysAttendance.Where(ae => ae.EnvoyId == envoy.Id && ae.SessionDateId == SessionDate.Id).Any())
                    {
                        _context.EnvoysAttendance.Add(new EnvoysAttendance
                        {
                            EnvoyId = envoy.Id,
                            SessionDateId = SessionDate.Id,
                        });
                        _context.SaveChanges();
                        counter++;
                    }
                    if (counter == amountEnvoys)
                        break;
                    await Task.Delay(100);
                }

            }
            catch (Exception ex)
            {
                return;
            }

        }

    }
}
