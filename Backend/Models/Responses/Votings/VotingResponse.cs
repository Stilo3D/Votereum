using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses.Votings
{
    public class VotingResponse : BasicResponse
    {
        public VotingData voting { get; set; }
    }
}
