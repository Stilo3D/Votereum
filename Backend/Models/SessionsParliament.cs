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
        [Required]
        public int StatusId { get; set; }
        [Required]
        public int ManagerId { get; set; }
        public SessionStatuses Status { get; set; }
        public User Manager { get; set; }
        public DateTime DateTime { get; set; }
    }
}
