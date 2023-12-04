using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Diagnostics.CodeAnalysis;

namespace Votereum.Models.Requests
{
    public class UpdateVotingProcedureAsManagerReq
    {
        public string Name { get; set; }
        public string Description { get; set; }
        public int VotingId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
     }
}
