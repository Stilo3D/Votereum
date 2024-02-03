using System.Text.Json.Serialization;

namespace Votereum.Models.Responses.Data
{
    public class OptionData
    {
        public string name { get; set; }
        public int id { get; set; }
    }
    public class SessionVotingData
    {
        public int Id { get; set; } 
        public string Name { get; set; }
        public string Description { get; set; }
        public int TypeId { get; set; }
        public string? TypeName { get; set; }
        public int Order { get; set; }
        //public int StatusId { get; set; }
        public DateTime? EndDate { get; set; }
        public int SessionId { get; set; }
        public int OptionsNumberToChoose { get; set; }
        public List<string> ListOptions{ get; set; }
        //public List<VoteResultsData> Results { get; set; }

        //public SessionVotingData()
        //{
        //    Results = new List<VoteResultsData>();
        //}
    }
}
