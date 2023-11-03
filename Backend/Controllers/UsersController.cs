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
using Votereum.Models.Requests;
using Votereum.Services.Interfaces;
using Votereum.Models.Dtos;
using Votereum.Models.Responses.Data;
using Votereum.Utils;

namespace Votereum.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly VotereumContext _context;
        private readonly IConfiguration _configuration;
        private readonly IUserService _userService;
        private readonly IHTTPService _httpService;

        public UsersController(VotereumContext context, IConfiguration configuration, IUserService userservice, IHTTPService httpservice)
        {
            _context = context;
            _configuration = configuration;
            _userService = userservice;
            _httpService = httpservice;
        }

        [HttpPost(EndpointsNames.Login)]
        public async Task<ActionResult<AuthResponse>> Login([FromForm] UserLogin user)
        {
            AuthResponse result = new AuthResponse();
            result = await _userService.Login(user);
            if (result.errorCode != 0)
            {
                return _httpService.HttpResult(result.errorCode, result.Message);
            }
            return _httpService.HttpOK(result);
        }

        [HttpPost(EndpointsNames.Register)]
        public async Task<ActionResult<UserData>> Register([FromForm] User user)
        {
            var result = await _userService.Register(user);
            if (result.errorCode != 0)
            {
                return _httpService.HttpResult(result.errorCode, result.Message);
            }
            return _httpService.HttpOK(result);
        }

        // GET: api/GetUsers
        [HttpGet(EndpointsNames.GetUsers)]
        [Authorize(Roles = RoleAccessRights.OnlyAdmin)]
        public async Task<ActionResult<UsersResponse>> GetUsers()
        {
            var response = await _userService.GetUsers();
            if (response.errorCode != 0)
            {
                return _httpService.HttpResult(response.errorCode);
            }
            return _httpService.HttpOK(response);
        }
        
        // GET: api/GetUsers
        [HttpGet(EndpointsNames.GetUser)]
        [Authorize(Roles = RoleAccessRights.OnlyAdmin)]
        public async Task<ActionResult<UsersResponse>> GetUser(int UserId)
        {
            var response = await _userService.GetUser(UserId);
            if (response.errorCode != 0)
            {
                return _httpService.HttpResult(response.errorCode);
            }
            return _httpService.HttpOK(response);
        }

        // GET: api/GetManagers
        [HttpGet(EndpointsNames.GetManagers)]
        [Authorize(Roles = RoleAccessRights.OnlyAdmin)]
        public async Task<ActionResult<ManagersResponse>> GetManagers()
        {
            var response = await _userService.GetManagers();
            if (response.errorCode != 0)
            {
                return _httpService.HttpResult(response.errorCode);
            }
            return _httpService.HttpOK(response);
        }

        // GET: api/GetManagers
        [HttpGet(EndpointsNames.GetEnvoys)]
        [Authorize(Roles = RoleAccessRights.AdminAndManager)]
        public async Task<ActionResult<EnvoysResponse>> GetEnvoys(int pageNumber, int pageSize)
        {
            var response = await _userService.GetEnvoys(pageNumber,pageSize);
            if (response.errorCode != 0)
            {
                return _httpService.HttpResult(response.errorCode,response.Message);
            }
            return _httpService.HttpOK(response);
        }

        // GET: api/GetRoles
        [HttpGet(EndpointsNames.GetRoles)]
        [Authorize(Roles = RoleAccessRights.OnlyAdmin)]
        public async Task<ActionResult<UsersResponse>> GetRoles()
        {
            var response = await _userService.GetRoles();
            if (response.errorCode != 0)
            {
                return _httpService.HttpResult(response.errorCode);
            }
            return _httpService.HttpOK(response);
        }

        // GET: api/GetRoles
        [HttpGet(EndpointsNames.GetGetSearchedPaginatedUsers)]
        [Authorize(Roles = RoleAccessRights.OnlyAdmin)]
        public async Task<ActionResult<List<UserData>>> GetSearchedPaginatedUsers(string search, int pageNumber, int pageSize)
        {
            var response = await _userService.GetSearchedPaginatedUsers(search, pageNumber, pageSize);
            if (response.errorCode != 0)
            {
                return _httpService.HttpResult(response.errorCode);
            }
            return _httpService.HttpOK(response);
        }

        [HttpPost("SetUserRole")]
        [Authorize(Roles = RoleAccessRights.OnlyAdmin)]
        public ActionResult<BasicResponse> SeUserRole([FromBody] UserRoleReq userRole)
        {
            BasicResponse result = _userService.SetUserRole(userRole.UserId,userRole.RoleId);
            if (result.errorCode != 0)
            {
                return _httpService.HttpResult(result.errorCode);
            }
            return _httpService.HttpOK(result);
        }
    }
}
