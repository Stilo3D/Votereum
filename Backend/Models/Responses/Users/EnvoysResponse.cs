using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses.Users
{
    public class EnvoysResponse : BasicResponse
    {
        public List<UserData> envoys { get; set; }
        public int envoysNumber { get; set; }
        public bool isOnlyEnvoys { get; set; } = true;
    }
}
