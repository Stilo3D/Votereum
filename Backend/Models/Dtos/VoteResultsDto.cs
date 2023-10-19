using Nethereum.ABI.FunctionEncoding.Attributes;

namespace Votereum.Models.Dtos
{
    [FunctionOutput]
    public class VoteResultsDto
    {
        [Parameter("string[]", "candidatesNames", 1)]
        public List<string> CandidatesNames { get; set; }

        [Parameter("uint[]", "votes", 2)]
        public List<int> Votes { get; set; }
    }
}
