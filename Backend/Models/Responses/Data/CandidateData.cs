using System.ComponentModel.DataAnnotations;

namespace Votereum.Models.Responses.Data
{
    public class CandidateData
    {
        [Required]
        public int CandidateNr { get; set;}
        [Required]
        public string FullName { get; set; }
    }
}
