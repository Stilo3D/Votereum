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

namespace Votereum.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly VotereumContext _context;
        private readonly IConfiguration _configuration;

        public UsersController(VotereumContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        // GET: api/Users
        [HttpGet]
        [Authorize(Roles ="Owner")]
        public async Task<ActionResult<IEnumerable<User>>> GetUsers()
        {
            if (_context.Users == null)
            {
                return NotFound();
            }

            return await _context.Users.ToListAsync();
        }

        [HttpPost("Login")]
        public async Task<ActionResult<AuthResponse>> Login([FromForm] UserLogin user)
        {
            AuthResponse result = new AuthResponse();
            if (ModelState.IsValid)
            {
                var hasher = new PasswordHasher<User>();
                var userDB = await _context.Users.Include(r => r.Role).FirstOrDefaultAsync(u => u.Pesel.Equals(user.Pesel));
                if (userDB == null)
                {
                    return Unauthorized("Błędny pesel lub hasło");
                }
                if (userDB.IsVerified == false)
                {
                    return Unauthorized("Konto jest nieaktywne");
                }

                var passwordValid = hasher.VerifyHashedPassword(null, userDB.Password, user.Password) == PasswordVerificationResult.Success;

                if (!passwordValid)
                {
                    return Unauthorized("Błędny pesel lub hasło");
                }
                var key = Encoding.ASCII.GetBytes(_configuration["JWT:SecretKey"]);
                var tokenHandler = new JwtSecurityTokenHandler();

                var claims = new[]
                {
                    new Claim(ClaimTypes.Name,userDB.Pesel),
                    new Claim(ClaimTypes.Role,userDB.Role.RoleName)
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
                return Ok(result);

                //return Ok("Login successful. You have " + userDB.Role.RoleName + " rights");
            }
            else
            {
                return BadRequest();
            }
        }


        //// POST: api/Users/Register
        //// To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost("Register")]
        public async Task<ActionResult<User>> PostUser([FromForm] User user)
        {

            if (ModelState.IsValid)
            {
                user.Password = user.PasswordHash();

                if (UserExists(user.Pesel))
                {
                    return Conflict("Użytkownik o podanym PESELU istnieje");
                }

                if (!user.ValidatePesel())
                {
                    return BadRequest("Niepoprawny numer PESEL");
                }

                if (!user.ValidateID())
                {
                    return BadRequest("Niepoprawny numer dowodu");
                }

                user.IsVerified = true;
                user.Role = _context.Roles.FirstOrDefault(r => r.RoleName.Equals("User"));

                _context.Users.Add(user);
                await _context.SaveChangesAsync();

                return Ok("Register successful");
            }
            else
            {
                return BadRequest();
            }
        }

        //// GET: api/Users/5
        //[HttpGet("{id}")]
        //public async Task<ActionResult<User>> GetUser(string id)
        //{
        //    if (_context.Users == null)
        //    {
        //        return NotFound();
        //    }
        //    var user = await _context.Users.FindAsync(id);

        //    if (user == null)
        //    {
        //        return NotFound();
        //    }

        //    return user;
        //}

        //// PUT: api/Users/5
        //// To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        //[HttpPut("{id}")]
        //public async Task<IActionResult> PutUser(string id, User user)
        //{
        //    if (id != user.Pesel)
        //    {
        //        return BadRequest();
        //    }

        //    _context.Entry(user).State = EntityState.Modified;

        //    try
        //    {
        //        await _context.SaveChangesAsync();
        //    }
        //    catch (DbUpdateConcurrencyException)
        //    {
        //        if (!UserExists(id))
        //        {
        //            return NotFound();
        //        }
        //        else
        //        {
        //            throw;
        //        }
        //    }

        //    return NoContent();
        //}


        //// DELETE: api/Users/5
        //[HttpDelete("{id}")]
        //public async Task<IActionResult> DeleteUser(string id)
        //{
        //    if (_context.Users == null)
        //    {
        //        return NotFound();
        //    }
        //    var user = await _context.Users.FindAsync(id);
        //    if (user == null)
        //    {
        //        return NotFound();
        //    }

        //    _context.Users.Remove(user);
        //    await _context.SaveChangesAsync();

        //    return NoContent();
        //}

        private bool UserExists(string id)
        {
            return (_context.Users?.Any(e => e.Pesel == id)).GetValueOrDefault();
        }
    }
}
