using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses.Users
{
    public class UserResponse : BasicResponse
    {
        public UserData user { get; set; } = new UserData();
    }
}
