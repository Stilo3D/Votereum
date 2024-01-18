using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses.Sessions
{
    public class SessionDatesResponse : BasicResponse
    { 
        public List<SessionDate> SessionDates { get; set; } = new List<SessionDate>();
    }
}
