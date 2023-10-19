using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses
{
    public class CandidatesResponse
    {
        public List<CandidateData> candidates { get; set; }

        public CandidatesResponse()
        {
            candidates = new List<CandidateData>();
        }
    }
}
