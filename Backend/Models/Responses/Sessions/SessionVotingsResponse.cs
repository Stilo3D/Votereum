using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses
{
    public class SessionVotingsResponse:BasicResponse
    {
        public List<ParliamentVotingData> votings { get; set; }
    }
}
