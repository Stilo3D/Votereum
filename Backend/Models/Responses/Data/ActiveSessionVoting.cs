using Votereum.Models.Dtos;

namespace Votereum.Models.Responses.Data
{
    public class ActiveSessionVoting
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public int TypeId { get; set; }
        public string TypeName { get; set; }
        public int StatusId { get; set; }
        public int SessionId { get; set; }
        public bool IsActive { get; set; }
        public bool IsNext { get; set; }
        public int Order { get; set; }
        public bool Voted { get; set; }
        public int VotesNumber { get; set; }
        public int ForVotesNumber { get; set; }
        public int AbstainVotesNumber { get; set; }
        public int AgainstVotesNumber { get; set; }
        public int OptionsNumberToChoose { get; set; }
        public List<string> ListOptions { get; set; }
        public List<listVotingResults> ListVotingResults { get; set; }
    }

    public class listVotingResults
    {
        public int OptionNr { get; set; }
        public int Votes { get; set; }
        public List<EnvoyData> Voters { get; set; }
    }
}
