using Nethereum.ABI.FunctionEncoding.Attributes;
using System.ComponentModel.DataAnnotations;
using System.Numerics;

namespace Votereum.Models.Responses.Data
{
    public class VoteResultsData
    {
        [Required]
        public int CandidateNr { get; set; }
        [Required]
        public string Name { get; set; }
        [Required]
        public double percentageOfVotes {  get; set; }  
        public int? votes {  get; set; }  
    }
}
