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
using Votereum.Services.Interfaces;
using Votereum.Models.Dtos;
using Votereum.Models.Responses.Data;
using System.Drawing.Printing;


namespace Votereum.Services
{
    public class UserService : IUserService
    {
        private readonly VotereumContext _context;
        private readonly IConfiguration _configuration;

        public UserService(VotereumContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        public async Task<UsersResponse> GetUsers()
        {
            var users = await _context.Users.ToListAsync();
            UsersResponse result = new UsersResponse();
            result.users = new List<UserData>();
            foreach (var user in users)
            {
                result.users.Add(new UserData
                {
                    Id = user.Id,
                    Name = user.Name,
                    Surname = user.Surname,
                    Pesel = user.HidePesel(),
                    RoleId = user.RoleId
                });
            }
            return result;
        }

        public async Task<UserResponse> GetUser(int UserId)
        {
            UserResponse result = new UserResponse();
            var user = await _context.Users.Include(r => r.Role).FirstOrDefaultAsync(u => u.Id == UserId);
            if (user == null)
            {
                result.errorCode = 404;
                result.Message = "Nie znaleziono użytkownika";
                return result;
            }
            result.user = new UserData
            {
                Id = UserId,
                Name = user.Name,
                Surname = user.Surname,
                Pesel = user.HidePesel(),
                RoleId = user.RoleId,
                RoleName = user.Role.RoleName,
            };
            return result;
        }

        public async Task<ManagersResponse> GetManagers()
        {
            var users = await _context.Users.Where(u => u.RoleId == 2).ToListAsync();
            ManagersResponse result = new ManagersResponse();
            result.users = new List<UserData>();

            if (users.Count < 1)
            {
                result.errorCode = 404;
                result.Message = "Nie znaleziono żadnego użytkownika zarządzajacego";
                return result;
            }

            foreach (var user in users)
            {
                result.users.Add(new UserData
                {
                    Id = user.Id,
                    Name = user.Name,
                    Surname = user.Surname,
                });
            }
            return result;
        }

        public async Task<EnvoysResponse> GetEnvoys(int pageNumber, int pageSize)
        {
            int startIndex = (pageNumber - 1) * pageSize;
            var envoys = await _context.Users
                .Include(r => r.Role)
                .Where(u => u.RoleId == 3)
                .ToListAsync();
            EnvoysResponse result = new();
            result.envoys = new List<UserData>();

            var paginatedEnvoys = envoys
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize);

            if (envoys.Count < 1)
            {
                result.errorCode = 404;
                result.Message = "Nie znaleziono żadnego Posła";
                return result;
            }

            foreach (var envoy in paginatedEnvoys)
            {
                result.envoys.Add(new UserData
                {
                    Id = envoy.Id,
                    Name = envoy.Name,
                    Surname = envoy.Surname,
                    Pesel = envoy.HidePesel(),
                    RoleId = envoy.RoleId,
                    RoleName = envoy.Role.RoleName,
                });
            }
            result.envoysNumber = envoys.Count;
            return result;
        }

        public async Task<UsersResponse> GetSearchedPaginatedUsers(string searchQuery, int pageNumber, int pageSize)
        {
            UsersResponse result = new UsersResponse();
            result.users = new List<UserData>();

            var users = _context.Users.AsEnumerable();
            var searchTerms = searchQuery.Split(' ');

            foreach (var term in searchTerms)
            {
                users = users.Where(p =>
                        p.Id.ToString().Equals(term) ||
                        p.Name.RemoveDiacritics().Contains(term.RemoveDiacritics(), StringComparison.OrdinalIgnoreCase) ||
                        p.Surname.RemoveDiacritics().Contains(term.RemoveDiacritics(), StringComparison.OrdinalIgnoreCase) ||
                        (term.Length == 11 && p.Pesel.Equals(term))
                );
            }

            int startIndex = (pageNumber - 1) * pageSize;
            var filtredUsers = users.Skip(startIndex).Take(pageSize).ToList();
            foreach (var user in filtredUsers)
            {
                var pesel = user.Pesel;
                string lastDigits = pesel.Substring(pesel.Length - 3);
                string maskedPesel = new string('*', pesel.Length - 3) + lastDigits;

                result.users.Add(new UserData
                {
                    Id = user.Id,
                    Name = user.Name,
                    Surname = user.Surname,
                    Pesel = maskedPesel,
                    RoleId = user.RoleId
                });
            }
            result.allUsersNumber = users.Count();
            return result;
        }

        public async Task<RolesResponse> GetRoles()
        {
            var roles = await _context.Roles.ToListAsync();
            RolesResponse result = new RolesResponse();
            result.roles = new List<RoleData>();
            foreach (var role in roles)
            {
                result.roles.Add(new RoleData
                {
                    RoleId = role.Id,
                    RoleName = role.RoleName,
                    PolishName = role.PolishName
                });
            }
            return result;
        }


        public async Task<AuthResponse> Login(UserLogin user)
        {
            AuthResponse result = new AuthResponse();

            var hasher = new PasswordHasher<User>();
            var userDB = await _context.Users.Include(r => r.Role).FirstOrDefaultAsync(u => u.Pesel.Equals(user.Pesel));
            if (userDB == null)
            {
                result.errorCode = 401;
                result.Message = "Błędny pesel lub hasło";
                return result;
            }
            if (userDB.IsVerified == false)
            {
                result.errorCode = 401;
                result.Message = "Konto jest nieaktywne";
                return result;
            }

            var passwordValid = hasher.VerifyHashedPassword(null, userDB.Password, user.Password) == PasswordVerificationResult.Success;

            if (!passwordValid)
            {
                result.errorCode = 401;
                result.Message = "Błędny pesel lub hasło";
                return result;
            }
            var key = Encoding.ASCII.GetBytes(_configuration["JWT:SecretKey"]);
            var tokenHandler = new JwtSecurityTokenHandler();

            var claims = new List<Claim>
            {
                new Claim(JwtRegisteredClaimNames.Sub,userDB.Id.ToString()),
                new Claim(ClaimTypes.Role,userDB.Role.RoleName),
                new Claim("name",userDB.Name),
                new Claim("surName",userDB.Surname),
                new Claim("roleName",userDB.Role.RoleName),
                new Claim("rolePolishName",userDB.Role.PolishName)
            };

            var token = new JwtSecurityToken(
                issuer: _configuration["JWT:Issuer"],
                audience: _configuration["JWT:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddDays(1),
                signingCredentials: new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256) // Uwierzytelnianie z użyciem HMACSHA256
            );
            var tokenString = tokenHandler.WriteToken(token);
            result.accessToken = tokenString;
            result.Message = "Login successful. You have " + userDB.Role.RoleName + " rights";
            return result;
        }
        public async Task<UserResponse> Register(User user)
        {
            UserResponse result = new UserResponse();
            user.Password = user.PasswordHash();

            if (UserExists(user.Pesel))
            {
                result.errorCode = 409;
                result.Message = "Użytkownik o podanym PESELU istnieje";
                return result;
            }

            if (!user.ValidatePesel())
            {
                result.errorCode = 400;
                result.Message = "Niepoprawny numer PESEL";
                return result;
            }

            if (!user.ValidateID())
            {
                result.errorCode = 400;
                result.Message = "Niepoprawny numer dowodu";
                return result;
            }

            user.IsVerified = true;
            user.Role = _context.Roles.FirstOrDefault(r => r.RoleName.Equals("User"));

            _context.Users.Add(user);
            await _context.SaveChangesAsync();
            var newUser = _context.Users.FirstOrDefault(p => p.Pesel.Equals(user.Pesel));
            result.user = new UserData
            {
                Id = user.Id,
                Name = user.Name,
                Surname = user.Surname,
                Pesel = user.Pesel,
                RoleId = user.RoleId,
                RoleName = _context.Roles.FirstOrDefault(r => r.Id == user.RoleId).RoleName
            };
            result.Message = "Register successful";
            return result;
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
