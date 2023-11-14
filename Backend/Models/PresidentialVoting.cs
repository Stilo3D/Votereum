using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Votereum.Models
{
    [Table("Votings")]
    public class Voting:VotingAbstract
    {
        [Required]
        public int ManagerID { get; set; }
    }
}
