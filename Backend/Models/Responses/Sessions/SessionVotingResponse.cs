using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses
{
    public class SessionVotingResponse:BasicResponse
    {
        public SessionVotingsData session { get; set; }
    }
}
