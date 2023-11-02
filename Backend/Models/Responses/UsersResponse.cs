using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses
{
    public class UsersResponse : BasicResponse
    {
        public List<UserData> users { get; set; }
        public int allUsersNumber {  get; set; }
    }
}
