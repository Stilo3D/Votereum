using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses
{
    public class VotingResults:BasicResponse
    {
         public string Name { get; set; }
         public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public List<VoteResultsData> Results { get; set; }

        public VotingResults()
        {
            Results = new List<VoteResultsData>();
        }
    }
}
