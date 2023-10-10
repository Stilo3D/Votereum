using System.ComponentModel.DataAnnotations;

namespace Votereum.Models
{
    public class Vote
    {
        [Key]
        public int Id { get; set; }
        [Required]
        [StringLength(50)]
        public string Name { get; set; }
        [Required]
        [StringLength(200)]
        public string Description { get; set; }
        [Required]
        public int TypeID { get; set; }
        [Required]
        public int UserManageID { get; set; }
        [Required]
        public DateTime StartDate { get; set; }
        [Required]
        public DateTime EndDate { get; set; }
        public VoteTypes? Type { get; set; }
    }
}
