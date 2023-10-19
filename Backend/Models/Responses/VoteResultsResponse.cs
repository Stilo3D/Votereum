using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses
{
    public class VoteResultsResponse
    {
        public List<VoteResultsData> Results { get; set; }

        public VoteResultsResponse() { Results = new List<VoteResultsData>(); }
    }
}
