namespace Votereum.Models.Requests
{
    public class AddSchedulePointReq
    {
        public int Id { get; set; }
        public int SessionDateId { get; set; }
        public int Order {  get; set; }
        public string Content { get; set; }
    }
}
