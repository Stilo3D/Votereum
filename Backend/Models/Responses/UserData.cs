namespace Votereum.Models.Responses
{
    public class UserData:BasicResponse
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Surname { get; set; }
        public string Pesel { get; set; }
        public int RoleId { get; set; }
    }
}
