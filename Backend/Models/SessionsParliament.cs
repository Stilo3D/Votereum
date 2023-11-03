using System.ComponentModel.DataAnnotations;

namespace Votereum.Models
{
    public class SessionsParliament
    {
        [Key]
        public int Id { get; set; }
        [Required]
        public string Name { get; set; }
        [Required]
        public string Description { get; set; }
        public int Status { get; set; }
        public DateTime DateTime { get; set; }
    }
}
