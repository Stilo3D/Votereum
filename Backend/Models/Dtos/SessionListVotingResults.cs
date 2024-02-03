using Nethereum.ABI.FunctionEncoding.Attributes;
using System;
using System.Numerics;

namespace Votereum.Models.Dtos
{
    public class ListOption
    {
        [Parameter("string", "name", 1)]
        public string name { get; set; }
        [Parameter("uint", "id", 2)]
        public BigInteger id { get; set; }
        [Parameter("uint", "votesNumber", 3)]
        public BigInteger votesNumber { get; set; }
        [Parameter("tuple[]", "voters", 4)]
        public List<EnvoyData> voters { get; set; }
    }

    [FunctionOutput]
    public class SessionListVotingResults
    {
        [Parameter("tuple[]", "listVotingResults", 1)]
        public List<ListOption> listVotingResults { get; set; }
    }
}
