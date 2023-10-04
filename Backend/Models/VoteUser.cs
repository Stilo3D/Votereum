using System.ComponentModel.DataAnnotations;

namespace Votereum.Models
{
    public class VoteUser
    {
        [Key]
        public int VoteID { get; set; }
        [Key]
        public int UserID { get; set; }
    }
}
