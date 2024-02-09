using Microsoft.ApplicationInsights.Extensibility.Implementation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using Org.BouncyCastle.Ocsp;
using System.Security.Claims;
using Votereum.Data;
using Votereum.Models.Dtos;
using Votereum.Models;
using Votereum.Models.Requests;
using Votereum.Models.Responses;
using Votereum.Models.Responses.Sessions;
using Votereum.Services;
using Votereum.Services.Interfaces;
using Votereum.Utils;
using static Microsoft.ApplicationInsights.MetricDimensionNames.TelemetryContext;
using System.ComponentModel.DataAnnotations.Schema;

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
        [Authorize(Roles = RoleAccessRights.AdminAndManager)]
        public async Task<ActionResult<SessionsResponse>> GetSessions()
        {
            SessionsResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _sessionService.GetSessions(userId);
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
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = _sessionService.GetSession(userId, SessionId);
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

        [HttpGet(EndpointsNames.GetCurrentSession)]
        [Authorize(Roles = RoleAccessRights.ManagerAndEnvoy)]
        public ActionResult<SessionResponse> GetCurrentSession()
        {
            SessionResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = _sessionService.GetCurrentSession(userId);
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
        public ActionResult<SessionVotingsResponse> GetSessionVotings(int SessionId)
        {
            SessionVotingsResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = _sessionService.GetSessionVotings(userId, SessionId);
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

        [HttpGet(EndpointsNames.GetSessionDates)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public ActionResult<SessionDatesResponse> GetSessionDates(int SessionId)
        {
            SessionDatesResponse response;
            try
            {
                response = _sessionService.GetSessionDates(SessionId);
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

        [HttpGet(EndpointsNames.GetActiveSessionVotings)]
        [Authorize(Roles = RoleAccessRights.ManagerAndEnvoy)]
        public async Task<ActionResult<ActiveSessionVotingsResponse>> GetActiveSessionVotings(int SessionId)
        {
            ActiveSessionVotingsResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _sessionService.GetActiveSessionVotings(userId, SessionId);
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

        [HttpGet(EndpointsNames.GetSessionVoting)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public async Task<ActionResult<SessionVotingResponse>> GetSessionVoting(int VotingId)
        {
            SessionVotingResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _sessionService.GetSessionVoting(userId, VotingId);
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

        [HttpGet(EndpointsNames.GetPresentEnvoys)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public async Task<ActionResult<PresentEnvoysResponse>> GetPresentEnvoys(int SessionId)
        {
            PresentEnvoysResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _sessionService.GetPresentEnvoys(userId, SessionId);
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

        [HttpGet(EndpointsNames.GetSchedulePoints)]
        [Authorize(Roles = RoleAccessRights.ManagerAndEnvoy)]
        public ActionResult<ScheduleResponse> GetSchedulePoints(int SessionId)
        {
            ScheduleResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = _sessionService.GetSchedulePoints(userId, SessionId);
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

        [HttpGet(EndpointsNames.GetPDFResults)]
        [Authorize(Roles = RoleAccessRights.AdminAndManager)]
        public ActionResult<PDFResponse> GetPDFResults(int VotingId)
        {
            PDFResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = _sessionService.GetPDFResults(userId, VotingId);
                if (response.ErrorCode != 0)
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
                return File(response.pdfBytes, "application/pdf", "Wyniki.pdf");
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
        }

        [HttpPost(EndpointsNames.ConfirmPresence)]
        [Authorize(Roles = RoleAccessRights.ManagerAndEnvoy)]
        public async Task<ActionResult<BasicResponse>> ConfirmAttedance(ConfirmAttendanceReq req)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _sessionService.ConfirmPresence(userId, req.SessionId);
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

        [HttpPost(EndpointsNames.InsertSessionVoting)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public async Task<ActionResult<BasicResponse>> InsertSessionVoting([FromBody] SessionVotingInsertReq req)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _sessionService.InsertSessionVoting(userId, req.SessionId, req.TypeId, req.Order, req.Name, req.Description, req.ListOptions, req.OptionsNumber);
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

        [HttpPost(EndpointsNames.UpdateSessionVoting)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public async Task<ActionResult<BasicResponse>> UpdateSessionVoting([FromBody] SessionVotingInsertReq req)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _sessionService.UpdateSessionVoting(userId, req.UpdateId, req.SessionId, req.TypeId, req.Order, req.Name, req.Description, req.ListOptions, req.OptionsNumber);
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

        [HttpPost(EndpointsNames.SetSessionStatus)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public async Task<ActionResult<BasicResponse>> SetStatus(SetSessionStatusReq req)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _sessionService.ChangeStatus(userId, req.SessionId, req.StatusId);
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

        [HttpPost(EndpointsNames.SetSessionVotingStatus)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public async Task<ActionResult<BasicResponse>> SetVotingStatus(SetSessionVotingStatusReq req)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _sessionService.ChangeVotingStatus(userId, req.VotingId, req.StatusId);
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


        [HttpPost(EndpointsNames.AddEditSchedulePoint)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public ActionResult<BasicResponse> AddEditSchedulePoint(AddSchedulePointReq req)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                if (req.Id == 0)
                {
                    response = _sessionService.AddSchedulePoint(req.SessionDateId, req.Order, req.Content, userId);
                }
                else
                {
                    response = _sessionService.EditSchedulePoint(req.Id, req.SessionDateId, req.Order, req.Content, userId);
                }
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


        [HttpPost(EndpointsNames.VoteOnSessionVoting)]
        [Authorize(Roles = RoleAccessRights.ManagerAndEnvoy)]
        public async Task<ActionResult<BasicResponse>> Vote([FromBody] SessionVotingVoteReq req)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _sessionService.Vote(userId, req.VotingId, req.OptionNumber);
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
        [HttpPost(EndpointsNames.VoteOnSessionListVoting)]
        [Authorize(Roles = RoleAccessRights.ManagerAndEnvoy)]
        public async Task<ActionResult<BasicResponse>> VoteInListVoting([FromBody] SessionVotingListVoteReq req)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _sessionService.VoteInListVoting(userId, req.VotingId, req.OptionIds);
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

        [HttpPost(EndpointsNames.AddSessionDates)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public async Task<ActionResult<BasicResponse>> AddDates(AddSessionDatesReq req)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _sessionService.AddDates(req.Dates, req.SessionId, userId);

                if (response.ErrorCode != 0)
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }

            return _httpService.HttpOK(response);
        }

        [HttpPost(EndpointsNames.UpdateSessionAsManager)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public ActionResult<BasicResponse> UpdateSession([FromBody] VotingProcedureInsertReq req)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = _sessionService.UpdateSession(userId, req.UpdateId, req.Name, req.Description, req.ManagerId);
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

        [HttpDelete(EndpointsNames.DeleteSchedulePoint)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public ActionResult<BasicResponse> DeleteSchedulePoint(int PointId)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = _sessionService.DeleteSchedulePoint(PointId, userId);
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

        [HttpDelete(EndpointsNames.DeleteSessionDate)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public ActionResult<BasicResponse> DeleteSessionDate(int SessionDateId)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = _sessionService.DeleteSessionDate(SessionDateId, userId);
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

        //Endpoint test
        //[HttpGet("AddAttendance")]
        //public async Task<ActionResult> AddAttedance(int SessionId, int amountEnvoys)
        //{
        //    try
        //    {
        //        var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
        //        await _sessionService.AddAttedance(SessionId, amountEnvoys);
        //    }
        //    catch (Exception ex)
        //    {
        //        return _httpService.HttpResult(500, ex.Message);
        //    }
        //    return Ok();
        //}
    }
}