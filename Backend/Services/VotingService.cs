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
            var votes = _context.Votes.Include(v => v.Type).Where(u => (u.TypeID == 1) || (u.TypeID!=1 && user.RoleId==3)).ToList(); //RoleID=3 dla posła
            foreach (var vote in votes)
            {
                response.votes.Add(new VoteData
                {
                    Name = vote.Name,
                    Description = vote.Description,
                    TypeID = vote.TypeID,
                    //TypeName = _context.VoteTypes.FirstOrDefault(vt => vt.Id == vote.TypeID).Name,
                    TypeName = vote.Type.Name,
                    IsVoted = _context.VoteUsers.Any(vu => vu.UserID == UserId && vu.VoteID == vote.Id),
                    StartDate = vote.StartDate,
                    EndDate = vote.EndDate,
                });
            }
            return response;
        }
        public VotesResponse GetManageUserVotes(int UserId)
        {
            VotesResponse response = new VotesResponse();
            response.votes = new List<VoteData>();
            var votes = _context.Votes.Include(v => v.Type).Where(u => u.UserManageID == UserId).ToList();
            foreach (var vote in votes)
            {
                response.votes.Add(new VoteData
                {
                    Name = vote.Name,
                    Description = vote.Description,
                    TypeID = vote.TypeID,
                    TypeName = vote.Type.Name,
                    //TypeName = _context.VoteTypes.FirstOrDefault(vt => vt.Id == vote.TypeID).Name,
                    StartDate = vote.StartDate,
                    EndDate = vote.EndDate,
                });
            }
            return response;

        }
        public BasicResponse InsertVotes(string Name, string Description, int TypeId, int UserManageID, DateTime StartDate, DateTime EndDate)
        {
            BasicResponse response = new BasicResponse();
            _context.Votes.Add(new Models.Vote { Name = Name, Description = Description, TypeID = TypeId, UserManageID = UserManageID, StartDate = StartDate, EndDate = EndDate });
            _context.SaveChanges();
            return response;

        }
        public BasicResponse UpdateVotes(int UpdateVoteID,string Name, string Description, int TypeID, int UserManageID, DateTime StartDate, DateTime EndDate)
        {
            BasicResponse response = new BasicResponse();
            var Vote = _context.Votes.FirstOrDefault(v => v.Id == UpdateVoteID);
            Vote.Name=Name;
            Vote.Description=Description;
            Vote.TypeID=TypeID;
            Vote.UserManageID=UserManageID;
            Vote.StartDate=StartDate;
            Vote.EndDate=EndDate;
            _context.SaveChanges();
            return response;

        }
        public BasicResponse Vote(int VoteId, int UserId)
        {
            BasicResponse response = new BasicResponse();
            _context.VoteUsers.Add(new VoteUser { UserID = UserId, VoteID = VoteId});
            _context.SaveChanges();
            return response;
        }
    }
}
