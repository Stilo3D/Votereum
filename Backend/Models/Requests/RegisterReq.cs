namespace Votereum.Models.Requests
{
    public class RegisterReq
    {
        public string Pesel { get; set; }
        public string Name { get; set; }
        public string Surname { get; set; }
        public string Password { get; set; }
        public string RePassword { get; set; }
        public string IDCardNumber { get; set; }
    }
}
