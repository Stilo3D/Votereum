namespace Votereum.Models.Requests
{
    public class VoteReq
    {
        public int VoteId { get; set; }
        public int UserId { get; set;}
        public int CandidateNumber {  get; set;}
    }
}
