using System.ComponentModel.DataAnnotations;

namespace Votereum.Models.Responses.Data
{
    public class CandidateData
    {
        [Required]
        public string FullName { get; set; }
    }
}
