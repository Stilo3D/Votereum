using Microsoft.EntityFrameworkCore;
using Votereum.Data;
using Votereum.Models;
using Votereum.Models.Responses;
using Votereum.Models.Responses.Data;
using Votereum.Services.Interfaces;

namespace Votereum.Services
{
    public class VotingService : IVotingService
    {
        private readonly VotereumContext _context;
        private readonly IConfiguration _configuration;

        public VotingService(VotereumContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        public VotesResponse GetUserVotes(int UserId)
        {
            VotesResponse response = new VotesResponse();
            response.votes = new List<VoteData>();
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            if (user == null)
            {
                response.Message = "Użytkownik nie istnieje";
                response.errorCode = 404;
                return response;
            }
            var votes = _context.Votes.Include(v => v.Type).Where(u => (u.TypeID == 1) || (u.TypeID != 1 && user.RoleId == 3)).ToList(); //RoleID=3 dla posła
            foreach (var vote in votes)
            {
                response.votes.Add(new VoteData
                {
                    Id = vote.Id,
                    Name = vote.Name,
                    Description = vote.Description,
                    TypeID = vote.TypeID,
                    TypeName = vote.Type.Name,
                    IsVoted = _context.VoteUsers.Any(vu => vu.UserID == UserId && vu.VoteID == vote.Id),
                    StartDate = vote.StartDate,
                    EndDate = vote.EndDate,
                    IsStarted = vote.StartDate < DateTime.Now,
                    IsExpire = vote.EndDate < DateTime.Now
                });
            }
            return response;
        }
        public VotesResponse GetManageUserVotes(int UserId)
        {
            VotesResponse response = new VotesResponse();
            response.votes = new List<VoteData>();
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            if (user == null)
            {
                response.Message = "Użytkownik nie istnieje";
                response.errorCode = 404;
                return response;
            }
            var votes = _context.Votes.Include(v => v.Type).Where(u => u.UserManageID == UserId).ToList();
            foreach (var vote in votes)
            {
                response.votes.Add(new VoteData
                {
                    Id = vote.Id,
                    Name = vote.Name,
                    Description = vote.Description,
                    TypeID = vote.TypeID,
                    TypeName = vote.Type.Name,
                    StartDate = vote.StartDate,
                    EndDate = vote.EndDate,
                });
            }
            return response;

        }
        public BasicResponse InsertVotes(string Name, string Description, int TypeId, int UserManageID, DateTime StartDate, DateTime EndDate)
        {
            BasicResponse response = new BasicResponse();
            if (StartDate > EndDate)
            {
                response.Message = "Data rozpoczęcia nie może być poźniejsza niż zakończenia";
                response.errorCode = 400;
                return response;
            }
            _context.Votes.Add(new Vote { Name = Name, Description = Description, TypeID = TypeId, UserManageID = UserManageID, StartDate = StartDate, EndDate = EndDate });
            _context.SaveChanges();
            response.Message = "Głosowanie zostało dodane";
            return response;

        }
        public BasicResponse UpdateVotes(int UpdateVoteID, string Name, string Description, int TypeID, int UserManageID, DateTime StartDate, DateTime EndDate)
        {
            BasicResponse response = new BasicResponse();
            var Vote = _context.Votes.FirstOrDefault(v => v.Id == UpdateVoteID);
            if (StartDate > EndDate)
            {
                response.Message = "Data rozpoczęcia nie może być późniejsza niż zakończenia";
                response.errorCode = 400;
                return response;
            }
            Vote.Name = Name;
            Vote.Description = Description;
            Vote.TypeID = TypeID;
            Vote.UserManageID = UserManageID;
            Vote.StartDate = StartDate;
            Vote.EndDate = EndDate;
            _context.SaveChanges();
            response.Message = "Głosowanie zostało zmodyfikowane";
            return response;

        }
        public BasicResponse Vote(int VoteId, int UserId, int CandidateNumber)
        {
            BasicResponse response = new BasicResponse();
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            var vote = _context.Votes.FirstOrDefault(v => v.Id == VoteId);
            if (user == null)
            {
                response.Message = "Użytkownik nie istnieje";
                response.errorCode = 404;
                return response;
            }
            if (vote == null)
            {
                response.Message = "Głosowanie nie istnieje";
                response.errorCode = 404;
                return response;
            }
            if (user.RoleId != 3 && (vote.TypeID == 2 || vote.TypeID == 3))
            {
                response.Message = "Nie masz uprawnień do oddania głosu w tym głosowaniu";
                response.errorCode = 400;
                return response;
            }
            if (_context.VoteUsers.Any(vu => vu.UserID == UserId && vu.VoteID == vote.Id))
            {
                response.Message = "Głos został już oddany";
                response.errorCode = 400;
                return response;
            }
            _context.VoteUsers.Add(new VoteUser { UserID = UserId, VoteID = VoteId });
            _context.SaveChanges();
            response.Message = "Głos oddany";
            return response;
        }
    }
}
