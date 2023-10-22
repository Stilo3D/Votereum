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

        // GET: api/GetUsers
        [HttpGet("GetUsers")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<UsersResponse>> GetUsers()
        {
            if (_context.Users == null)
            {
                _httpService.HttpResult(404);//Notfound
            }
            var response = await _userService.GetUsers();
            return _httpService.HttpOK(response);
            //return Ok(response);
        }

        // GET: api/GetManagePeople
        [HttpGet("GetManagePeople")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<UserPartData>> GetManagePeople()
        {
            if (_context.Users == null)
            {
                _httpService.HttpResult(404);//Notfound
            }
            var response = await _userService.GetManagePeople();
            return _httpService.HttpOK(response);
        }

        // GET: api/GetRoles
        [HttpGet("GetRoles")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<UsersResponse>> GetRoles()
        {
            if (_context.Roles == null)
            {
                return _httpService.HttpResult(404);
            }
            var response = await _userService.GetRoles();
            //return Ok(response);
            return _httpService.HttpOK(response);
            //return new StatusCodeResult(200);
        }

        // GET: api/GetRoles
        [HttpGet("GetFilteredUsers")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<List<UserData>>> GetFilteredUsers(string search)
        {
            if (_context.Users == null)
            {
                return _httpService.HttpResult(404);
            }
            var response = await _userService.GetFilteredUsers(search);
            return _httpService.HttpOK(response);
            //return Ok(response);
        }

        [HttpPost("Login")]
        public async Task<ActionResult<AuthResponse>> Login([FromForm] UserLogin user)
        {
            AuthResponse result = new AuthResponse();
            result = await _userService.Login(user);
            if (result.errorCode != 0)
            {
                return _httpService.HttpResult(result.errorCode,result.Message);
            }
            return _httpService.HttpOK(result);
            //return Ok(result);
        }

        [HttpPost("SetUserRole")]
        public ActionResult<BasicResponse> SeUserRole([FromBody] UserRoleReq userRole)
        {
            BasicResponse result = _userService.SetUserRole(userRole.UserId,userRole.RoleId);
            if (result.errorCode != 0)
            {
                return _httpService.HttpResult(result.errorCode);
            }
            return _httpService.HttpOK(result);
        }

        //// POST: api/Users/Register
        //// To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost("Register")]
        public async Task<ActionResult<UserData>> Register([FromForm] User user)
        {
            var result = await _userService.Register(user);
            if (result.errorCode != 0)
            {
                return _httpService.HttpResult(result.errorCode, result.Message);
            }
            return _httpService.HttpOK(result);
        }
    }
}
