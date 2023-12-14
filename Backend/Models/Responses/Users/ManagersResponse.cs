using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses.Users
{
    public class ManagersResponse : BasicResponse
    {
        public List<UserData> users { get; set; }
    }
}
