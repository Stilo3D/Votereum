using System.ComponentModel.DataAnnotations;

namespace Votereum.Models
{
    public class SessionVotingUsersVote
    {
        [Key]
        public int VotingId { get; set; }
        public ParliamentVoting Voting { get; set; }
        [Key]
        public int UserId { get; set; }
        public User User { get; set; }
    }
}
