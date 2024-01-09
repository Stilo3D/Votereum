using System.ComponentModel.DataAnnotations;

namespace Votereum.Models
{
    public class VotingTypes
    {
        [Key]
        public int Id { get; set; }
        [Required]
        public string Name { get; set; }
    }
}
