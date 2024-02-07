namespace Votereum.Models.Requests
{
    public class SessionVotingListVoteReq
    {
        public int VotingId { get; set; }
        public int[] OptionIds { get; set; }
    }
}
