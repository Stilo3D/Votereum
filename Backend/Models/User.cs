using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using Swashbuckle.AspNetCore.Annotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.IdentityModel.Tokens.Jwt;
using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace Votereum.Models
{
    public class User
    {
        [Key]
        public string Pesel { get; set; }

        [Required]
        public string Name { get; set; }

        [Required]
        public string Surname { get; set; }

        [Required]
        [SwaggerSchema(Format = "password")]
        [JsonIgnore]
        public string Password { get; set; }

        [Required]
        [NotMapped]
        [SwaggerSchema(Format = "password")]
        [JsonIgnore]
        public string Repassword { get; set; }

        public bool IsVerified { get; set; }

        [Required]
        public string IDCardNumber { get; set; }

        [Required]
        public int RoleId { get; set; }
        public Role? Role { get; set; }
        public User()
        {

        }
        public User(string pesel, string name, string surname, string email, string password, string IDCardNumber, int RoleId, bool IsVerified = false)
        {
            Pesel = pesel;
            Name = name;
            Surname = surname;
            Password = password;
            this.RoleId = RoleId;
            this.IDCardNumber = IDCardNumber;
            this.IsVerified = IsVerified;
        }

        public bool VerifyLogin(string pesel, string password)
        {
            if (Pesel.Equals(pesel) && Password.Equals(password))
            {
                return true;
            }
            return false;
        }

        public string PasswordHash()
        {
            var hasher = new PasswordHasher<User>();
            Password = hasher.HashPassword(this, Password);
            return Password;
        }
    }
}
