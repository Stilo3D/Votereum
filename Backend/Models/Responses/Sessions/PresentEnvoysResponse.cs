using Votereum.Models.Responses.Data;

namespace Votereum.Models.Responses.Sessions
{
    public class PresentEnvoysResponse:BasicResponse
    {
        public List<PresentEnvoy> Envoys {  get; set; } = new List<PresentEnvoy>();
        public int NumberOfPresent {  get; set; } = 0;
        public bool IsQuorum {  get; set; } = false;
    }
}
