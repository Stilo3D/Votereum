using Nethereum.ABI.FunctionEncoding.Attributes;

namespace Votereum.Models.Dtos
{
    [FunctionOutput]
    public class VotingResultsDto
    {
        [Parameter("uint[]", "candidatesId", 1)]
        public List<int> candidatesIds { get; set; }

        [Parameter("string[]", "candidatesNames", 2)]
        public List<string> CandidatesNames { get; set; }

        [Parameter("uint[]", "votes", 3)]
        public List<int> Votes { get; set; }
    }
}
