namespace Votereum.Models.Responses.Data
{
    public class SchedulePointData
    {
        public int Id { get; set; }
        public string Content { get; set; }
        public int Order { get; set; }
        public int SessionDateId { get; set; }
        public SessionDates SessionDate { get; set; }
    }
}
