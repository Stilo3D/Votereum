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
using Votereum.Models.Responses.Users;
using static System.Runtime.InteropServices.JavaScript.JSType;
using Votereum.Models.Requests;

namespace Votereum.Services
{
    public class UserService : IUserService
    {
        private readonly VotereumContext _context;
        private readonly IConfiguration _configuration;
        private readonly IErrorService _errorService;

        public UserService(VotereumContext context, IConfiguration configuration, IErrorService errorService)
        {
            _context = context;
            _configuration = configuration;
            _errorService = errorService;
        }

        public async Task<UsersResponse> GetUsers()
        {
            var users = await _context.Users.ToListAsync();
            UsersResponse result = new UsersResponse();
            result.users = new List<UserData>();
            if (users.Count == 0)
            {
                return _errorService.GetErrorResponse<UsersResponse>("Nie znaleziono żadnego użytkownika", 404);
            }
            foreach (var user in users)
            {
                result.users.Add(new UserData
                {
                    Id = user.Id,
                    Name = user.Name,
                    Surname = user.Surname,
                    Pesel = user.HidePesel(),
                    IsEnvoy = user.IsEnvoy,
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
                return _errorService.GetErrorResponse<UserResponse>("Nie znaleziono użytkownika", 404);
            }
            if (user.Role == null)
            {
                return _errorService.GetErrorResponse<UserResponse>("Nie znaleziono roli użytkownika", 404);
            }
            result.user = new UserData
            {
                Id = UserId,
                Name = user.Name,
                Surname = user.Surname,
                Pesel = user.HidePesel(),
                RoleId = user.RoleId,
                RoleName = user.Role.RoleName,
                PolishRoleName = user.Role.PolishName,
                Position = user.Position,
                IsEnvoy = user.IsEnvoy,
            };
            return result;
        }

        public async Task<ManagersResponse> GetManagers()
        {
            var users = await _context.Users.Where(u => u.RoleId == 2).ToListAsync();
            ManagersResponse result = new ManagersResponse();
            result.users = new List<UserData>();

            if (users.Count == 0)
            {
                return _errorService.GetErrorResponse<ManagersResponse>("Nie znaleziono żadnego użytkownika zarządzajacego", 404);
            }

            foreach (var user in users)
            {
                result.users.Add(new UserData
                {
                    Id = user.Id,
                    Name = user.Name,
                    Surname = user.Surname,
                    IsEnvoy = user.IsEnvoy,
                    Position = user.Position,
                });
            }
            return result;
        }

        public async Task<EnvoysResponse> GetEnvoys(int pageNumber, int pageSize)
        {
            int startIndex = (pageNumber - 1) * pageSize;
            var envoys = await _context.Users
                .Include(r => r.Role)
                .Where(u => u.IsEnvoy == true && (u.RoleId == 2 || u.RoleId == 3))
                .ToListAsync();
            EnvoysResponse result = new();
            result.envoys = new List<UserData>();

            var paginatedEnvoys = envoys
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize);

            if (envoys.Count == 0)
            {
                return _errorService.GetErrorResponse<EnvoysResponse>("Nie znaleziono żadnego Posła", 404);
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
            if (users.Count() == 0)
            {
                return _errorService.GetErrorResponse<UsersResponse>("Nie znaleziono żadnego użytkownika", 404);
            }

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
            var paginatedUsers = users
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize);
             foreach (var user in paginatedUsers)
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
                    RoleId = user.RoleId,
                    IsEnvoy = user.IsEnvoy,
                    Position = user.Position,
                });
            }
            result.numberOfUsers = users.Count();
            return result;
        }

        public async Task<RolesResponse> GetRoles()
        {
            var roles = await _context.Roles.ToListAsync();

            if (roles.Count == 0)
            {
                return _errorService.GetErrorResponse<RolesResponse>("Nie znaleziono żadnej roli", 404);
            }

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
                return _errorService.GetErrorResponse<AuthResponse>("Błędny pesel lub hasło", 401);
            }
            var passwordValid = hasher.VerifyHashedPassword(null, userDB.Password, user.Password) == PasswordVerificationResult.Success;

            if (!passwordValid)
            {
                return _errorService.GetErrorResponse<AuthResponse>("Błędny pesel lub hasło", 401);
            }
            if (userDB.IsVerified == false)
            {
                return _errorService.GetErrorResponse<AuthResponse>("Konto jest nieaktywne", 401);
            }

            var key = Encoding.ASCII.GetBytes(_configuration["JWT:SecretKey"]);
            var tokenHandler = new JwtSecurityTokenHandler();

            var claims = new List<Claim>
            {
                new Claim(JwtRegisteredClaimNames.Sub,userDB.Id.ToString()),
                new Claim(ClaimTypes.Role,userDB.Role.RoleName),
            };

            var token = new JwtSecurityToken(
                issuer: _configuration["JWT:Issuer"],
                audience: _configuration["JWT:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddDays(1),
                signingCredentials: new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256)
            );
            var tokenString = tokenHandler.WriteToken(token);
            result.accessToken = tokenString;
            result.Message = "Login successful. You have " + userDB.Role.RoleName + " rights";
            return result;
        }
        public async Task<UserResponse> Register(RegisterReq req)
        {
            UserResponse result = new UserResponse();
            if (!req.Password.Equals(req.RePassword))
            {
                return _errorService.GetErrorResponse<UserResponse>("Podane hasła nie są takie same", 400);
            }

            var user = new User
            {
                Pesel = req.Pesel,
                Name = req.Name,
                Surname = req.Surname,
                Password = req.Password,
                IDCardNumber = req.IDCardNumber
            };

            user.Password = user.PasswordHash();

            if (UserExists(user.Pesel))
            {
                return _errorService.GetErrorResponse<UserResponse>("Użytkownik o podanym PESELU istnieje", 409);
            }

            if (!user.ValidatePesel())
            {
                return _errorService.GetErrorResponse<UserResponse>("Niepoprawny numer PESEL", 400);
            }

            var birthday = user.GetDateBirth();

            if (user.CalculateAge(birthday) < 18)
                return _errorService.GetErrorResponse<UserResponse>("Musisz mieć ukończone 18 lat", 400);

            if (!user.ValidateID())
            {
                return _errorService.GetErrorResponse<UserResponse>("Niepoprawny numer dowodu", 400);
            }

            user.IsVerified = true;
            user.Role = _context.Roles.FirstOrDefault(r => r.Id == 4);
            if (user.Role == null)
            {
                return _errorService.GetErrorResponse<UserResponse>("Nie znaleziono roli", 404);
            }

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            result.user = new UserData
            {
                Id = user.Id,
                Name = user.Name,
                Surname = user.Surname,
                Pesel = user.Pesel,
                RoleId = user.RoleId,
                RoleName = user.Role.RoleName
            };
            result.Message = "Register successful";
            return result;
        }

        public BasicResponse ValidPasswordReset(string Pesel, string IdCardNumber)
        {
            BasicResponse response = new BasicResponse();
            var user = _context.Users.FirstOrDefault(u => u.IDCardNumber.Equals(IdCardNumber) && u.Pesel.Equals(Pesel));
            if (user == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nie znalezion takiego użytkownika", 404);
            }
            response.Value = user.Id.ToString();
            return response;
        }

        public BasicResponse ChangePassword(string Password, string RePassword, int UserId)
        {
            BasicResponse response = new BasicResponse();
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            if (user == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono takiego użytkownika", 404);
            }
            if (!Password.Equals(RePassword))
            {
                return _errorService.GetErrorResponse<BasicResponse>("Hasła nie są takie same", 404);
            }
            user.Password = Password;
            user.PasswordHash();
            _context.SaveChanges();
            return response;
        }

        public BasicResponse SetUserRole(int userId, int roleId)
        {
            BasicResponse result = new BasicResponse();
            var user = _context.Users.Include(u => u.Role).FirstOrDefault(user => user.Id == userId);
            if (user == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono użytkownika", 404);
            }
            if (_context.Roles.FirstOrDefault(role => role.Id == roleId) == null)
            {
                return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono roli", 404);
            }

            user.IsEnvoy = roleId == 3 ? true : false;
            user.Position = null;

            if (user.RoleId == 3 && roleId == 2)
            {
                user.Position = "Marszałek Sejmu RP";
                user.IsEnvoy = true;
            }

            if (user.RoleId == 4 && roleId == 2)
                user.Position = "Przewodniczący Państwowej Komisji Wyborczej";

            user.RoleId = roleId;
            _context.SaveChanges();
            result.Message = "Pomyślnie zmieniono rolę";
            return result;
        }
        private bool UserExists(string id)
        {
            return (_context.Users?.Any(e => e.Pesel == id)).GetValueOrDefault();
        }
    }
}
