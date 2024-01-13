using Swashbuckle.AspNetCore.Annotations;
using System.Text.Json.Serialization;

namespace Votereum.Models.Requests
{
    public class ResetPasswordReq
    {
        public string Password { get; set; }
        public string RePassword { get; set; }
        public int UserId { get; set; }
    }
}
