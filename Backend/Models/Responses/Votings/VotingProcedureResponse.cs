namespace Votereum.Models.Responses.Votings
{
    public class VotingProcedureResponse : BasicResponse
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public int TypeId { get; set; }
        public int ManagerId { get; set; }
    }
}
