namespace Votereum.Models.Requests
{
    public class SetSessionVotingStatusReq
    {
        public int VotingId { get; set; }
        public int? StatusId { get; set; }
    }
}
