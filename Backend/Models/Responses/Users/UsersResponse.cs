using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses.Users
{
    public class UsersResponse : BasicResponse
    {
        public List<UserData> users { get; set; }
        public int numberOfEnvoys { get; set; }
    }
}
