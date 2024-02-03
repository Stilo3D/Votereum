using Nethereum.ABI.FunctionEncoding.Attributes;
using System.Numerics;

namespace Votereum.Models.Dtos
{
    [FunctionOutput]
    public class SessionListVotingOptions
    {
        [Parameter("uint[]", "optionIds", 1)]
        public List<int> optionIds { get; set; }

        [Parameter("string[]", "optionNames", 2)]
        public List<string> optionNames { get; set; }
        [Parameter("uint", "optionNumberToChoose", 3)]
        public int optionNumberToChoose { get; set; }

    }
}
