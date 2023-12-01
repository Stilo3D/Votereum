using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses
{
    public class SessionVotingResponse:BasicResponse
    {
        public ParliamentVotingData session { get; set; }
    }
}
