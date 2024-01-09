using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses.Votings
{
    public class VotingsResponse : BasicResponse
    {
        public List<VotingData> votings { get; set; }
    }
}
