using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using Votereum.Data;
using Votereum.Models;
using Votereum.Models.Responses;
using Votereum.Services;
using System.Globalization;

namespace Votereum.Services
{
    public class UserService : IUserService
    {
        private readonly VotereumContext _context;
        private readonly IConfiguration _configuration;
        private readonly IUserService _userService;

        public UserService(VotereumContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }
        public async Task<List<UserData>> GetUsers()
        {
            var users = await _context.Users.ToListAsync();
            List<UserData> result = new List<UserData>();
            foreach (var user in users)
            {
                var pesel = user.Pesel;
                string lastDigits = pesel.Substring(pesel.Length - 3);
                string maskedPesel = new string('*', pesel.Length - 3) + lastDigits;

                result.Add(new UserData
                {
                    Id = user.Id,
                    Name = user.Name,
                    Surname = user.Surname,
                    Pesel = maskedPesel,
                    RoleId = user.RoleId
                });
            }
            return result;
        }

        public async Task<List<UserData>> GetFilteredUsers(string searchQuery)
        {
            List<UserData> result = new List<UserData>();
            var users = _context.Users.AsEnumerable();
            var searchTerms = searchQuery.Split(' '); // Dzielimy zapytanie na słowa

            foreach (var term in searchTerms)
            {
                users = users.Where(p =>
                        p.Id.ToString().Equals(term) ||
                        p.Name.RemoveDiacritics().Contains(term.RemoveDiacritics(), StringComparison.OrdinalIgnoreCase) ||
                        p.Surname.RemoveDiacritics().Contains(term.RemoveDiacritics(), StringComparison.OrdinalIgnoreCase) ||
                        (term.Length==11 && p.Pesel.Equals(term))
                );
            }
            var filtredUsers = users.ToList();
            foreach (var user in filtredUsers)
            {
                var pesel = user.Pesel;
                string lastDigits = pesel.Substring(pesel.Length - 3);
                string maskedPesel = new string('*', pesel.Length - 3) + lastDigits;

                result.Add(new UserData
                {
                    Id = user.Id,
                    Name = user.Name,
                    Surname = user.Surname,
                    Pesel = maskedPesel,
                    RoleId = user.RoleId
                });
            }
            return result;
        }
        
        public async Task<List<RoleData>> GetRoles()
        {
            var roles = await _context.Roles.ToListAsync();
            List<RoleData> result = new List<RoleData>();
            foreach (var role in roles)
            {
                result.Add(new RoleData
                {
                    RoleId = role.Id,
                    RoleName = role.RoleName,
                    PolishName = role.PolishName
                });
            }
            return result;
        }

        public async Task<BasicResponse> Login(UserLogin user)
        {
            BasicResponse result = new BasicResponse();

            var hasher = new PasswordHasher<User>();
            var userDB = await _context.Users.Include(r => r.Role).FirstOrDefaultAsync(u => u.Pesel.Equals(user.Pesel));
            if (userDB == null)
            {
                //return Unauthorized("Błędny pesel lub hasło");
                result.errorCode = 401;
                result.Message = "Błędny pesel lub hasło";
                return result;
            }
            if (userDB.IsVerified == false)
            {
                result.errorCode = 401;
                result.Message = "Konto jest nieaktywne";
                return result;
                // return Unauthorized("Konto jest nieaktywne");
            }

            var passwordValid = hasher.VerifyHashedPassword(null, userDB.Password, user.Password) == PasswordVerificationResult.Success;

            if (!passwordValid)
            {
                result.errorCode = 401;
                result.Message = "Błędny pesel lub hasło";
                return result;
                //return Unauthorized("Błędny pesel lub hasło");
            }
            var key = Encoding.ASCII.GetBytes(_configuration["JWT:SecretKey"]);
            var tokenHandler = new JwtSecurityTokenHandler();

            var claims = new[]
            {
                new Claim(ClaimTypes.Role,userDB.Role.RoleName),
                new Claim("Role",userDB.Role.RoleName)
            };

            var token = new JwtSecurityToken(
                issuer: _configuration["JWT:Issuer"],
                audience: _configuration["JWT:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddDays(1),
                signingCredentials: new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256) // Uwierzytelnianie z użyciem HMACSHA256
            );
            var tokenString = tokenHandler.WriteToken(token);
            //result.accessToken = tokenString;
            result.Value = tokenString;
            return result;

            //return Ok("Login successful. You have " + userDB.Role.RoleName + " rights");
        }
        public async Task<BasicResponse> Register(User user)
        {
            BasicResponse result = new BasicResponse();
            user.Password = user.PasswordHash();

            if (UserExists(user.Pesel))
            {
                result.errorCode = 409;
                result.Message = "Użytkownik o podanym PESELU istnieje";
                return result;
                //return Conflict("Użytkownik o podanym PESELU istnieje");
            }

            if (!user.ValidatePesel())
            {
                result.errorCode = 400;
                result.Message = "Niepoprawny numer PESEL";
                return result;
                //return BadRequest("Niepoprawny numer PESEL");
            }

            if (!user.ValidateID())
            {
                result.errorCode = 400;
                result.Message = "Niepoprawny numer dowodu";
                return result;
                //return BadRequest("Niepoprawny numer dowodu");
            }

            user.IsVerified = true;
            user.Role = _context.Roles.FirstOrDefault(r => r.RoleName.Equals("User"));

            _context.Users.Add(user);
            await _context.SaveChangesAsync();
            return result;
            //return Ok("Register successful");
        }

        public BasicResponse SetUserRole(int userID, int roleID)
        {
            BasicResponse result = new BasicResponse();
            var user = _context.Users.FirstOrDefault(user => user.Id == userID);
            if (user == null)
            {
                result.Message = "Nie znaleziono użytkownika";
                result.errorCode = 400;
                return result;
            }
            if (_context.Roles.FirstOrDefault(role => role.Id == roleID) == null)
            {
                result.Message = "Nie znaleziono roli";
                result.errorCode = 400;
                return result;
            }
            user.RoleId = roleID;
            _context.SaveChanges();
            result.Message = "Pomyślnie zmieniono role";
            return result;
        }
        private bool UserExists(string id)
        {
            return (_context.Users?.Any(e => e.Pesel == id)).GetValueOrDefault();
        }
    }
}
