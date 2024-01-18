using System.ComponentModel.DataAnnotations;
using System.Diagnostics.Contracts;

namespace Votereum.Models
{
    public class SchedulePoint
    {
        [Key]
        public int Id { get; set; }
        public string Content { get; set; }
        public int Order { get; set; }
        public int SessionDateId { get; set; }
        public SessionDates SessionDate { get; set; }
    }
}
