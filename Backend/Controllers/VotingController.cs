using Azure;
using Microsoft.ApplicationInsights.Extensibility.Implementation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Org.BouncyCastle.Ocsp;
using System.Security.Claims;
using Votereum.Data;
using Votereum.Models;
using Votereum.Models.Dtos;
using Votereum.Models.Requests;
using Votereum.Models.Responses;
using Votereum.Models.Responses.Data;
using Votereum.Models.Responses.Votings;
using Votereum.Services;
using Votereum.Services.Interfaces;
using Votereum.Utils;

namespace Votereum.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class VotingController : ControllerBase
    {
        private readonly VotereumContext _context;
        private readonly IConfiguration _configuration;
        private readonly IVotingService _votingService;
        private readonly ISessionService _sessionService;
        private readonly CheckVotingStatusService _statusCheckService;
        private readonly IHTTPService _httpService;

        public VotingController(VotereumContext context, IConfiguration configuration, IVotingService votingservice, ISessionService sessionService, CheckVotingStatusService statusCheckService, IHTTPService httpservice)
        {
            _context = context;
            _configuration = configuration;
            _votingService = votingservice;
            _sessionService = sessionService;
            _statusCheckService = statusCheckService;
            _httpService = httpservice;
        }

        [HttpGet(EndpointsNames.GetVotingProcedure)]
        [Authorize(Roles = RoleAccessRights.AdminAndManager)]
        public ActionResult<VotingProcedureResponse> GetVotingProcedure(int TypeId, int VotingId)
        {
            VotingProcedureResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                if (TypeId == 1)
                {
                    response = _votingService.GetVoting(userId, VotingId);
                }
                else
                {
                    response = _sessionService.GetSessionForEdit(userId, VotingId);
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

        [HttpGet(EndpointsNames.GetUserVotings)]
        [Authorize(Roles = RoleAccessRights.All)]
        public async Task<ActionResult<VotingsResponse>> GetUserVotings()
        {
            VotingsResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _votingService.GetUserVotings(userId);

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

        [HttpGet(EndpointsNames.GetActiveVoting)]
        [Authorize(Roles = RoleAccessRights.All)]
        public async Task<ActionResult<VotingResponse>> GetActiveVotingProcedure()
        {
            VotingResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _votingService.GetActiveVotingProcedure(userId);

                if (response.ErrorCode != 0)
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpGet(EndpointsNames.GetManagerUserVotings)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public ActionResult<VotingsResponse> GetManagerUserVotings()
        {
            VotingsResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = _votingService.GetManagerUserVotings(userId);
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

        [HttpPost(EndpointsNames.Vote)]
        [Authorize(Roles = RoleAccessRights.All)]
        public async Task<ActionResult<BasicResponse>> Vote([FromBody] VoteReq req)
        {
            BasicResponse response;
            try
            {
                response = await _votingService.Vote(req.VotingId, req.UserId, req.CandidateNumber);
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

        [HttpPost(EndpointsNames.InsertVotingProcedure)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public async Task<ActionResult<BasicResponse>> InsertVotingProcedure([FromBody] VotingProcedureInsertReq req)
        {
            BasicResponse response;
            try
            {
                if (req.TypeId == 1)
                {
                    response = await _votingService.InsertVoting(req.Name, req.Description, req.TypeId, req.ManagerId);
                }
                else
                {
                    response = await _sessionService.InsertSession(req.Name, req.Description, req.ManagerId);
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

        [HttpPost(EndpointsNames.UpdateVotingProcedure)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public ActionResult<BasicResponse> UpdateVotingProcedure([FromBody] VotingProcedureInsertReq req)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                if (req.TypeId == 1)
                {
                    response = _votingService.UpdateVoting(userId, req.UpdateId, req.Name, req.Description, req.ManagerId);
                }
                else
                {
                    response = _sessionService.UpdateSession(userId, req.UpdateId, req.Name, req.Description, req.ManagerId);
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

        [HttpPost(EndpointsNames.UpdateVotingProcedureAsManager)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public ActionResult<BasicResponse> UpdateVotingProcedureAsManager([FromBody] UpdateVotingProcedureAsManagerReq req)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = _votingService.UpdateVotingAsManager(userId, req.VotingId, req.Name, req.Description, req.StartDate, req.EndDate);

                if (response.ErrorCode != 0)
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpPost(EndpointsNames.OpenVoting)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public async Task<ActionResult<BasicResponse>> OpenVoting(int VotingId)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _votingService.OpenVoting(userId, VotingId);

                if (response.ErrorCode != 0)
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }
        [HttpPost(EndpointsNames.CloseVoting)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public async Task<ActionResult<BasicResponse>> CloseVoting(int VotingId)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _votingService.CloseVoting(userId, VotingId);

                if (response.ErrorCode != 0)
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }


        [HttpPost(EndpointsNames.AddCandidates)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public async Task<ActionResult<BasicResponse>> AddCandidates(AddCandidatesReq updateCandidates)
        {
            BasicResponse response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                response = await _votingService.AddCandidates(updateCandidates.CandidatesList, userId);

                if (response.ErrorCode != 0)
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }

            return _httpService.HttpOK(response);
        }

        [HttpGet(EndpointsNames.GetVotingsByType)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public async Task<ActionResult<VotingsResponse>> GetVotingsByType(int VotingType)
        {
            VotingsResponse response;
            try
            {
                response = await _votingService.GetVotingsByType(VotingType);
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

        [HttpGet(EndpointsNames.RunChecking)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public async Task<ActionResult<BasicResponse>> RunChecking()
        {
            BasicResponse response = new();
            try
            {
                response.Message = _statusCheckService.StartMonitoring();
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

        [HttpGet(EndpointsNames.StopChecking)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public async Task<ActionResult<BasicResponse>> StopChecking()
        {
            BasicResponse response = new();
            try
            {
                response.Message = _statusCheckService.StopMonitoring();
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
        [HttpGet(EndpointsNames.GetVotingResults)]
        [Authorize(Roles = RoleAccessRights.AdminAndManager)]
        public async Task<ActionResult<VotingResults>> GetVotingResults(int VotingId)
        {
            VotingResults response;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;

                response = await _votingService.GetVotingResults(userId, VotingId);
                if (response.ErrorCode != 0)
                    return _httpService.HttpResult(response.ErrorCode, response.Message);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpGet(EndpointsNames.GetPDFResults)]
        public ActionResult<string> GetPDFResults(int VotingId)
        {
            byte[] response;
            FileContentResult file;
            try
            {
                var userId = int.TryParse(HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int parseUserId) ? parseUserId : 0;
                var results = _votingService.GetVotingResults(userId, VotingId);

                var list = new List<ResultDto>();
                list.Add(new ResultDto { Name = "ZA", Result = 248, ResultType = "głosów" });
                list.Add(new ResultDto { Name = "PRZECIW", Result = 194, ResultType = "głosów" });
                list.Add(new ResultDto { Name = "WSTRZYMUJE SIĘ", Result = 18, ResultType = "głosów" });

                var votesList = new List<(string, string)>();

                var users = _context.Users.Where(u => u.RoleId == 3 || u.IsEnvoy == true).ToList();
                int i = 0;
                for (i = 0; i < users.Count; i++)
                {
                    if (i < 248)
                    {
                        votesList.Add(new(users[i].Name + " " + users[i].Surname, "ZA"));
                    }
                    else if (i< 442)
                    { 
                        votesList.Add(new(users[i].Name + " " + users[i].Surname, "PRZECIW"));
                    }
                    else
                    {
                        votesList.Add(new(users[i].Name + " " + users[i].Surname, "WSTRZYMUJĘ\nSIĘ"));
                    }
                }

                var dto = new PDFGenerateDto { Name = "Głosowanie 1 na V posiedzeniu sejmu", OptionsHeader = "Wybór", ResultHeader = "Ilość Posłow", Position = users[0].Position, Signature = users[0].Name + " " + users[0].Surname, IsPublic = true, Votes = votesList };
                response = PDFGenerator.PDFGenerate(list, dto);
                return File(response, "application/pdf", "Wynik.pdf");
                //if (response.ErrorCode != 0)
                //    return _httpService.HttpResult(response.ErrorCode, response.Message);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return file;
        }
    }
}

/*
 * 
 *                 list.Add(new PDFGenerateDto { Name = "ZA", Result = 200, ResultType = "głosów" });
                list.Add(new PDFGenerateDto { Name = "PRZECIW", Result = 100, ResultType = "głosów" });
                list.Add(new PDFGenerateDto { Name = "WSTRZYMUJE SIĘ", Result = 20, ResultType = "głosów" });
                response = PDFGenerator.PDFGenerate(list,"Głosowanie 1 na V posiedzeniu sejmu", 1, false);
 * 
 * */
