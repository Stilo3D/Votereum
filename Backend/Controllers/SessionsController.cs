using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Votereum.Data;
using Votereum.Models.Requests;
using Votereum.Models.Responses;
using Votereum.Services.Interfaces;
using Votereum.Utils;

namespace Votereum.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SessionsController : ControllerBase
    {
        private readonly VotereumContext _context;
        private readonly IConfiguration _configuration;
        private readonly ISessionService _sessionService;
        private readonly IHTTPService _httpService;

        public SessionsController(VotereumContext context, IConfiguration configuration, ISessionService sessionservice, IHTTPService httpservice)
        {
            _context = context;
            _configuration = configuration;
            _sessionService = sessionservice;
            _httpService = httpservice;
        }

        [HttpGet(EndpointsNames.GetSessions)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public async Task<ActionResult<SessionsResponse>> GetSessions()
        {
            SessionsResponse response;
            try
            {
                response = await _sessionService.GetSessions();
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

        [HttpGet(EndpointsNames.GetSession)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public ActionResult<SessionResponse> GetSession(int SessionId)
        {
            SessionResponse response;
            try
            {
                response = _sessionService.GetSession(SessionId);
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
        [HttpGet(EndpointsNames.GetSessionVotings)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public ActionResult<SessionVotingsResponse> GerSessionVoting(int SessionId)
        {
            SessionVotingsResponse response;
            try
            {
                response = _sessionService.GetSessionVotings(SessionId);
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

    }
}
