using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Votereum.Models
{
    public class Vote
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.None)]
        public int Id { get; set; }
        [Required]
        [StringLength(500)]
        public string Name { get; set; }
        [Required]
        [StringLength(1000)]
        public string Description { get; set; }
        [Required]
        public int TypeID { get; set; }
        [Required]
        public int UserManageID { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public VoteTypes? Type { get; set; }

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
