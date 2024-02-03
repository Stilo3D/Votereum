using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Diagnostics.CodeAnalysis;

namespace Votereum.Models.Requests
{
    public class SessionVotingInsertReq
    {
        public int SessionId { get; set; }
        public int Order { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public int TypeId { get; set; }
        public int UpdateId { get; set; }
        public string[]? ListOptions { get; set; }
        public int? OptionsNumber { get; set; }
    }
}
