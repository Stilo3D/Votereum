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
using Votereum.Models.Dtos;
using Votereum.Models.Responses.Data;
using Votereum.Models.Responses.Users;
using System.Collections.Specialized;
using Votereum.Models.Requests;

namespace Votereum.Services.Interfaces
{
    public interface IUserService
    {
        Task<UsersResponse> GetUsers();
        Task<UserResponse> GetUser(int UserId);
        Task<ManagersResponse> GetManagers();
        Task<EnvoysResponse> GetEnvoys(int pageNumber, int pageSize);
        Task<UsersResponse> GetSearchedPaginatedUsers(string searchQuery, int pageNumber, int pageSize);
        Task<RolesResponse> GetRoles();
        Task<AuthResponse> Login(UserLogin user);
        Task<UserResponse> Register(RegisterReq req);
        BasicResponse ValidPasswordReset(string Pesel, string IdCardNumber);
        BasicResponse ChangePassword(string Password, string RePassword, int UserId);
        BasicResponse SetUserRole(int userId, int roleId);
    }
}
