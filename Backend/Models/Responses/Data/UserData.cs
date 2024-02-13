namespace Votereum.Models.Responses.Data
{
    public class UserData
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Surname { get; set; }
        public string? Pesel { get; set; }
        public int? RoleId { get; set; }
        public string? RoleName { get; set; } = null;
        public string? PolishRoleName { get; set; } = null;
        public string? Position { get; set; } = null;
        public bool? IsEnvoy { get; set; } = false;
    }
}
