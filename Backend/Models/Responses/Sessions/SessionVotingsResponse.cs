using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses
{
    public class SessionVotingsResponse:BasicResponse
    {
        public List<SessionVotingData> votings { get; set; }
    }
}
