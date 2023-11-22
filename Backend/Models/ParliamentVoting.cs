using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace Votereum.Models
{
    [Table("ParliamentVotings")]
    public class ParliamentVoting : VotingAbstract
    {
        public int Order {  get; set; }
        public int SessionId { get; set; }
        public SessionsParliament? Session { get; set; }
    }
}
