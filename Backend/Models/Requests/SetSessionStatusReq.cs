namespace Votereum.Models.Requests
{
    public class SetSessionStatusReq
    {
        public int SessionId { get; set; }
        public int? StatusId { get; set; }
    }
}
