namespace Votereum.Models
{
    public class SessionDates
    {
        public int Id { get; set; }
        public DateTime Date { get; set; }
        public int SessionId { get; set; }
        public SessionsParliament Session { get; set;}
        public bool IsActive { get; set; }
    }
}
