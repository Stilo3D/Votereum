namespace Votereum.Models.Requests
{
    public class AddSessionDatesReq
    {
        public string[] Dates { get; set; }
        public int SessionId { get; set; }
    }
}
