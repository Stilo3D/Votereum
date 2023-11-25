using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Diagnostics.CodeAnalysis;

namespace Votereum.Models.Requests
{
    public class AddCandidatesReq
    {
        public string[] CandidatesList { get; set; }
        public int UserId { get; set; }

    }
}
