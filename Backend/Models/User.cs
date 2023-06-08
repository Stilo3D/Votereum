using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity;

namespace Voterum.Models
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
        public string Email { get; set; }

        [Required]
        public string Phone { get; set; }

        [Required]
        public string Password { get; set; }

        [Required]
        public string Role { get; set; }

        [Required]
        public bool IsVerified { get; set; }

        public User(string pesel, string name,string surname, string email, string phone, string password,string role, bool IsVerified = false)
        {
            Pesel = pesel;
            Name = name;
            Surname = surname;
            Email = email;
            Phone = phone;
            Password = password;
            Role = role;
            IsVerified = IsVerified;
        }

        public bool VerifyLogin(string email, string password)
        {
            if (Email.Equals(email) && Password.Equals(password))
            {
                return true;
            }
            return false;
        }

        public string PasswordHash()
        {
            var hasher = new PasswordHasher<User>();
            Password=hasher.HashPassword(this, Password);
            return Password;
        }
    }


}
