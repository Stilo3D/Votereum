using System.ComponentModel.DataAnnotations;
using Swashbuckle.AspNetCore.Annotations;
namespace Votereum.Models.Dtos
{
    public class UserLogin
    {
        [Required]
        public string Pesel { get; set; }
        [Required]
        [SwaggerSchema(Format = "password")]
        public string Password { get; set; }
    }
}
