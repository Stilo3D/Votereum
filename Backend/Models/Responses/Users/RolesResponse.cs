using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses.Users
{
    public class RolesResponse : BasicResponse
    {
        public List<RoleData> roles { get; set; }
    }
}
