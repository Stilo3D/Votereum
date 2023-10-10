using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses
{
    public class RolesResponse:BasicResponse
    {
        public List<RoleData> roles { get; set; }
    }
}
