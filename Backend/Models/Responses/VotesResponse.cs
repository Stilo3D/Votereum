using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses
{
    public class VotesResponse : BasicResponse
    {
        public List<VoteData> votes { get; set; }
    }
}
