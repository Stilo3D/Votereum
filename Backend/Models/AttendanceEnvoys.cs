namespace Votereum.Models
{
    public class AttendanceEnvoys
    {
        public int EnvoyId { get; set; }
        public int SessionDateId { get; set; }
        public User Envoy { get; set; }
        public SessionDates SessionDate { get; set; }
    }
}
