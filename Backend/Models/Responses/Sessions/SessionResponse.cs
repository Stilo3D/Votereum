using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses
{
    public class SessionResponse : BasicResponse
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public int StatusId { get; set; }
        public string StatusName { get; set; }
        public DateTime? NewestDate { get; set; }
        public List<string> Dates { get; set; }
        public bool UserIsPresent {  get; set; }
        public bool? IsEnvoy { get; set; }
    }
}
