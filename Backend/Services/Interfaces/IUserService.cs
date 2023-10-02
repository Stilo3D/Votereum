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
namespace Votereum.Services
{
    public interface IUserService
    {
        Task<List<UserData>> GetUsers();
        Task<List<UserData>> GetFilteredUsers(string search);
        Task<List<RoleData>> GetRoles();
        Task<BasicResponse> Login(UserLogin user);
        Task<BasicResponse> Register(User user);
        BasicResponse SetUserRole(int userID, int roleID);
    }
}
