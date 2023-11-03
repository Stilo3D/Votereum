using System.Text.Json.Serialization;

namespace Votereum.Models.Responses.Data
{
    public class VotingData
    {
        public int Id { get; set; } 
        public string Name { get; set; }
        public string Description { get; set; }
        public int TypeID { get; set; }
        public string? TypeName { get; set; }
        public bool? IsVoted { get; set; }
        public int StatusId { get; set; } //0 - nierozpoczete 1 - trwające - 2 zakoczone 
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public List<VoteResultsData> Results { get; set; }

        public VotingData()
        {
            Results = new List<VoteResultsData>();
        }
    }
}
