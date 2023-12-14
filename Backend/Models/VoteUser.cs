using System.ComponentModel.DataAnnotations;

namespace Votereum.Models
{
    public class VoteUser
    {
        [Key]
        public int VotingId { get; set; }
        [Key]
        public int UserId { get; set; }
    }
}
