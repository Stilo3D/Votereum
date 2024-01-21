using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Votereum.Models
{
    [Table("Votings")]
    public class Voting:VotingAbstract
    {
        [Column(Order = 4)]
        public DateTime? StartDate { get; set; }
        [Required]
        public int ManagerId { get; set; }
        public User Manager { get; set; }
        public VotingStatuses? Status { get; set; }
    
        /*
        0 - Głosowanie stworzone; do konfiguracji; nierozpoczęte
        1 - Kandydaci dodani do głosowania; nierozpoczęte
        2 - Aktywne; 
        3 - zakończone
         */
    }
}
