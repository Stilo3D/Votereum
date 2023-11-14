using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses
{
    public class SessionsResponse : BasicResponse
    {
        public List<SessionData> sessions { get; set; }
    }
}
