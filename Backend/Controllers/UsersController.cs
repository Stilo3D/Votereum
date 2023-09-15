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

namespace Votereum.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly VotereumContext _context;
        private readonly IConfiguration _configuration;
        private readonly IUserService _userService;

        public UsersController(VotereumContext context, IConfiguration configuration, IUserService userservice)
        {
            _context = context;
            _configuration = configuration;
            _userService = userservice;
        }

        // GET: api/Users
        [HttpGet("GetUsers")]
        [Authorize(Roles = "Owner")]
        public async Task<ActionResult<List<UserData>>> GetUsers()
        {
            if (_context.Users == null)
            {
                return NotFound();
            }
            var response = await _userService.GetUsers();
            return Ok(response);
        }

        [HttpPost("Login")]
        public async Task<ActionResult<AuthResponse>> Login([FromForm] UserLogin user)
        {
            AuthResponse result = new AuthResponse();
            var response = await _userService.Login(user);
            if (response.Error != 0)
            {
                throw new Exception(response.Message);
            }
            result.accessToken = response.Value;
            return Ok(result);
        }


        //// POST: api/Users/Register
        //// To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost("Register")]
        public async Task<ActionResult<User>> Register([FromForm] User user)
        {
            var response = await _userService.Register(user);
            return Ok(response);
        }
    }
}
