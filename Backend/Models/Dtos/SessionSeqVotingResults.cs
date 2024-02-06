using Nethereum.ABI.FunctionEncoding.Attributes;
using System.Numerics;

namespace Votereum.Models.Dtos
{
    public class EnvoyData
    {
        [Parameter("string", "fullname", 1)]

        public string fullname { get; set; }
        [Parameter("uint", "id", 2)]

        public BigInteger id { get; set; }
    }
    [FunctionOutput]
    public class SessionSeqVotingResults
    {
        [Parameter("tuple[]", "votesAgainst", 1)]
        public List<EnvoyData> votesAgainst { get; set; }

        [Parameter("tuple[]", "votesAbstain", 2)]
        public List<EnvoyData> votesAbstain { get; set; }

        [Parameter("tuple[]", "votesFor", 3)]
        public List<EnvoyData> votesFor { get; set; }
    }
}
