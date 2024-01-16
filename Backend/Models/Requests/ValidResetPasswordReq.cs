namespace Votereum.Models.Requests
{
    public class ValidResetPasswordReq
    {
        public string Pesel { get; set; }
        public string IdCardNumber { get; set; }
    }
}
