namespace Votereum.Models.Responses.Sessions
{
    public class ScheduleResponse : BasicResponse
    {
        public List<SchedulePoint> SchedulePoints { get; set; } = new List<SchedulePoint>();
    }
}
