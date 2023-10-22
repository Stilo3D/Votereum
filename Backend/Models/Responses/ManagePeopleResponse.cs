using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses
{
    public class ManagePeopleResponse : BasicResponse
    {
        public List<UserPartData> users { get; set; }
    }
}
