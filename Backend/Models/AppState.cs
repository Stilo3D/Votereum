using System.ComponentModel.DataAnnotations;

namespace Votereum.Models
{
    public class AppState
    {
        [Key]
        public int Id { get; set; }
        public int ModuleId { get; set; }
        public string Name { get; set; }
        public bool IsActive { get; set; }
    }
}
