using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Diagnostics.CodeAnalysis;

namespace Votereum.Models.Requests
{
    public class AddCandidatesReq
    {
        public required string[] CandidatesList { get; set; }
 
    }
}
