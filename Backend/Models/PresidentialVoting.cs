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
        public int ManagerID { get; set; }

        public int CheckStatus()
        {
            if (StartDate > DateTime.Now)//status nierozpoczęte
            {
                return 0;
            }
            else if (EndDate < DateTime.Now)//status zakonczone
            {
                return 2;
            }
            else return 1;
        }
    }
}
