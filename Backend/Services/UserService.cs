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
using Nethereum.Web3;
using Nethereum.Web3.Accounts;
using Nethereum.Hex.HexTypes;
using Nethereum.ABI.FunctionEncoding.Attributes;
using Nethereum.Contracts.CQS;
using Nethereum.Util;
using Nethereum.Hex.HexConvertors.Extensions;
using Nethereum.Contracts;
using Nethereum.Contracts.Extensions;
using System.Numerics;
using Nethereum.RPC.Eth.Transactions;
using System.Security.Cryptography.Xml;
using Org.BouncyCastle.Asn1.X509;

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
            return result;
        }

        public async Task<UsersResponse> GetFilteredUsers(string searchQuery)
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
            var filtredUsers = users.ToList();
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
            return result;
        }

        public async Task<RolesResponse> GetRoles()
        {
            var roles = await _context.Roles.ToListAsync();
            RolesResponse result = new RolesResponse();
            result.roles= new List<RoleData>();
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

            static async Task<string> GetBlockNumber()
            {
                var abi = @"[
	{
		""inputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""constructor""
	},
	{
		""inputs"": [
			{
				""internalType"": ""string[]"",
				""name"": ""candidatesList"",
				""type"": ""string[]""
			}
		],
		""name"": ""addCandidates"",
		""outputs"": [
			{
				""internalType"": ""string"",
				""name"": """",
				""type"": ""string""
			}
		],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""id"",
				""type"": ""uint256""
			}
		],
		""name"": ""addVoting"",
		""outputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""closeVoting"",
		""outputs"": [
			{
				""internalType"": ""string"",
				""name"": """",
				""type"": ""string""
			}
		],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""getAllResults"",
		""outputs"": [
			{
				""internalType"": ""string[]"",
				""name"": """",
				""type"": ""string[]""
			},
			{
				""internalType"": ""uint256[]"",
				""name"": """",
				""type"": ""uint256[]""
			}
		],
		""stateMutability"": ""view"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""openVoting"",
		""outputs"": [
			{
				""internalType"": ""string"",
				""name"": """",
				""type"": ""string""
			}
		],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [
			{
				""internalType"": ""string"",
				""name"": ""name"",
				""type"": ""string""
			}
		],
		""name"": ""vote"",
		""outputs"": [
			{
				""internalType"": ""string"",
				""name"": """",
				""type"": ""string""
			}
		],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	}
]";
                string privatek = "83c12e6b55386848bc3b326771378a9ca381810c2e7c636ddffc504c5b4f9ef2";
                var account = new Account(privatek);
                string net = "https://polygon-mumbai.g.alchemy.com/v2/-PnI8GENiZGoYX2Qc7SFKbQ7UnVjv1uJ";
                var web3 = new Web3(account, net);
                var contract = web3.Eth.GetContract(abi, "0x053dD82b1A996d22EBfcdA6AEf39Ce8015d02aDD");
                var function = contract.GetFunction("addVoting");

                var r7 = await web3.Eth.GasPrice.SendRequestAsync();

                var result = await function.SendTransactionAsync(account.Address, r7.HexValue, new HexBigInteger(0), 74);
                return result;
            }
            string resultt = await GetBlockNumber();
            result.errorCode = 401;
            result.Message = "Konto jest nieaktywne" + resultt;
            return result;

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
                new Claim("roleName",userDB.Role.RoleName)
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
            var newUser=_context.Users.FirstOrDefault(p => p.Pesel.Equals(user.Pesel));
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
