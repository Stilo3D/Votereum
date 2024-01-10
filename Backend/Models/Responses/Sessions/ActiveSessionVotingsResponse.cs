using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses.Sessions
{
    public class ActiveSessionVotingsResponse:BasicResponse
    {
        public List<ActiveSessionVoting> Votings { get; set; }  = new List<ActiveSessionVoting>();
        public int PresentEnvoysNumber { get; set; }
        public ActiveSessionVoting? ActiveVoting { get; set; }
        public ActiveSessionVoting? LastVoting { get; set; }
    }
}
