namespace Votereum.Models.Responses
{
    public class VotingProcedureResponse:BasicResponse
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public int TypeID {  get; set; }
        public int ManagerId { get; set; }
    }
}
