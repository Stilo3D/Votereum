using Nethereum.ABI.FunctionEncoding.Attributes;
using System.ComponentModel.DataAnnotations;
using System.Numerics;

namespace Votereum.Models.Responses.Data
{
    public class VoteResultsData
    {
        [Required]
        public string Name { get; set; }
        [Required]
        public int Votes { get; set; }
        public int percentValue { get; set; }   
    }
}
