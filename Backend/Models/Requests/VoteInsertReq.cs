using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Diagnostics.CodeAnalysis;

namespace Votereum.Models.Requests
{
    public class VoteInsertReq
    {
        public string Name { get; set; }
        public string Description { get; set; }
        public int TypeID { get; set; }
        public int UserManageID { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public int UpdateId { get; set; }
    }
}
