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
using Votereum.Models.Responses.Users;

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
            AuthResponse response;
            try
            {
                response = await _userService.Login(user);
                if (response.ErrorCode != 0)
                {
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
                }
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpPost(EndpointsNames.Register)]
        public async Task<ActionResult<UserData>> Register([FromForm] RegisterReq user)
        {
            UserResponse response;
            try
            {
                response = await _userService.Register(user);
                if (response.ErrorCode != 0)
                {
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
                }
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response.user);
        }

        [HttpPost(EndpointsNames.ValidPasswordReset)]
        public ActionResult<BasicResponse> ValidPasswordReset(ValidResetPasswordReq req)
        {
            BasicResponse response;
            try
            {
                response = _userService.ValidPasswordReset(req.Pesel, req.IdCardNumber);
                if (response.ErrorCode != 0)
                {
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
                }
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpPost(EndpointsNames.ChangePassword)]
        public ActionResult<BasicResponse> ChangePassword(ResetPasswordReq req)
        {
            BasicResponse response;
            try
            {
                response = _userService.ChangePassword(req.Password, req.RePassword, req.UserId);
                if (response.ErrorCode != 0)
                {
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
                }
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpGet(EndpointsNames.GetUsers)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public async Task<ActionResult<UsersResponse>> GetUsers()
        {
            UsersResponse response;
            try
            {
                response = await _userService.GetUsers();
                if (response.ErrorCode != 0)
                {
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
                }
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpGet(EndpointsNames.GetUser)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public async Task<ActionResult<UserResponse>> GetUser(int UserId)
        {
            UserResponse response;
            try
            {
                response = await _userService.GetUser(UserId);
                if (response.ErrorCode != 0)
                {
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
                }
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpGet(EndpointsNames.GetManagers)]
        [Authorize(Roles = RoleAccessRights.AdminAndManager)]
        public async Task<ActionResult<ManagersResponse>> GetManagers()
        {
            ManagersResponse response;
            try
            {
                response = await _userService.GetManagers();
                if (response.ErrorCode != 0)
                {
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
                }
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpGet(EndpointsNames.GetEnvoys)]
        [Authorize(Roles = RoleAccessRights.AdminAndManager)]
        public async Task<ActionResult<EnvoysResponse>> GetEnvoys(int pageNumber, int pageSize)
        {
            EnvoysResponse response;
            try
            {
                response = await _userService.GetEnvoys(pageNumber, pageSize);
                if (response.ErrorCode != 0)
                {
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
                }
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        // GET: api/GetRoles
        [HttpGet(EndpointsNames.GetRoles)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public async Task<ActionResult<RolesResponse>> GetRoles()
        {
            RolesResponse response;
            try
            {
                response = await _userService.GetRoles();
                if (response.ErrorCode != 0)
                {
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
                }
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpGet(EndpointsNames.GetSearchedPaginatedUsers)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public async Task<ActionResult<List<UsersResponse>>> GetSearchedPaginatedUsers(string search, int pageNumber, int pageSize)
        {
            UsersResponse response;
            try
            {
                response = await _userService.GetSearchedPaginatedUsers(search, pageNumber, pageSize);
                if (response.ErrorCode != 0)
                {
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
                }
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpPost(EndpointsNames.SetUserRole)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public ActionResult<BasicResponse> SeUserRole([FromBody] UserRoleReq userRole)
        {
            BasicResponse response;
            try 
            { 
                response = _userService.SetUserRole(userRole.UserId, userRole.RoleId);
                if (response.ErrorCode != 0)
                {
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
                }
            }
            catch(Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }
    }
}
