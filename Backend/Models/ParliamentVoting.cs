using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace Votereum.Models
{
    [Table("ParliamentVotings")]
    public class ParliamentVoting : VotingAbstract
    {
        [Column(Order = 1)]
        public new int Id { get; set; }
        public int Order {  get; set; }
        public int SessionId { get; set; }
        public SessionsParliament? Session { get; set; }
        public SessionVotingStatuses? Status { get; set; }

        /*
        0 - Nierozpoczęte       //add candidates during voting addition
        1 - Aktywne
        2 - Zakonczone
         */
    }
}
