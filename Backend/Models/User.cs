using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using Swashbuckle.AspNetCore.Annotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.IdentityModel.Tokens.Jwt;
using System.Text;
using Microsoft.IdentityModel.Tokens;
using Microsoft.EntityFrameworkCore;

namespace Votereum.Models
{
    public class User
    {
        [Key]
        public int Id { get; set; }

        [Required]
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

        public string? Position { get; set; }
        public bool? IsEnvoy { get; set; } = false;

        public List<EnvoysAttendance> Attendances { get; set; }
        public List<SessionVotingUsersVote> SessionVotingsVotes { get; set; }
        public List<VoteUser> VoteUsers { get; set; }

        public User()
        {

        }
        public User(string pesel, string name, string surname, string password, string IDCardNumber, int RoleId, string? position, bool IsVerified = false, bool isEnvoy = false)
        {
            Pesel = pesel;
            Name = name;
            Surname = surname;
            Password = password;
            this.RoleId = RoleId;
            this.IDCardNumber = IDCardNumber;
            this.IsVerified = IsVerified;
            IsEnvoy = isEnvoy;
            Position = position;
        }

        public string HidePesel()
        {
            var pesel = this.Pesel;
            string lastDigits = pesel.Substring(pesel.Length - 3);
            string maskedPesel = new string('*', pesel.Length - 3) + lastDigits;

            return maskedPesel;
        }

        public bool ValidatePesel()
        {
            if (this.Pesel == null)
                return false;

            int[] multipliers = { 1, 3, 7, 9, 1, 3, 7, 9, 1, 3 };

            int sum = 0;
            for (int i = 0; i < multipliers.Length; i++)
            {
                sum += multipliers[i] * int.Parse(Pesel[i].ToString());
            }

            int controlSum = 10 - sum % 10;

            if (controlSum.ToString().Equals(Pesel[10].ToString()))
            {
                return true;
            }
            return false;
        }

        public DateTime GetDateBirth()
        {
            int year = int.Parse(this.Pesel.Substring(0, 2));
            int month = int.Parse(this.Pesel.Substring(2, 2));
            int day = int.Parse(this.Pesel.Substring(4, 2));

            if (month > 80 && month <= 92)
            {
                year += 1800;
                month -= 80;
            }
            else if (month > 0 && month <= 12)
            {
                year += 1900;
            }
            else if (month > 20 && month <= 32)
            {
                year += 2000;
                month -= 20;
            }
            else if (month > 40 && month <= 52)
            {
                year += 2100;
                month -= 40;
            }
            else
            {
                throw new ArgumentException("Nieprawidłowy numer PESEL - nieprawidłowy miesiąc.");
            }

            return new DateTime(year, month, day);
        }

        public int CalculateAge(DateTime birthday)
        {
            DateTime today = DateTime.Today;
            TimeSpan difference = today - birthday;

            int age = (int)(difference.TotalDays / 365.25);

            return age;
        }

        public bool ValidateID()
        {
            string id = IDCardNumber;
            if (id.Length != 9)
            {
                return false;
            }

            int[] letterValues = new int[26];
            for (int i = 0; i < 26; i++)
            {
                letterValues[i] = 10 + i;
            }

            int[] weights = { 7, 3, 1, 9, 7, 3, 1, 7, 3 };

            int sum = 0;
            for (int i = 0; i < 9; i++)
            {
                if (i == 3)
                {
                    continue;
                }

                if (char.IsLetter(id[i]))
                {
                    int letterValue = letterValues[char.ToUpper(id[i]) - 'A'];
                    sum += letterValue * weights[i];
                }
                else if (char.IsDigit(id[i]))
                {
                    int digitValue = int.Parse(id[i].ToString());
                    sum += digitValue * weights[i];
                }
                else
                {
                    return false;
                }
            }

            int controlSum = sum % 10;
            return controlSum == int.Parse(id[3].ToString());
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
