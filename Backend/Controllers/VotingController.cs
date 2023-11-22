using Azure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Org.BouncyCastle.Ocsp;
using Votereum.Data;
using Votereum.Models;
using Votereum.Models.Requests;
using Votereum.Models.Responses;
using Votereum.Models.Responses.Data;
using Votereum.Services.Interfaces;
using Votereum.Utils;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace Votereum.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class VotingController : ControllerBase
    {
        private readonly VotereumContext _context;
        private readonly IConfiguration _configuration;
        private readonly IVotingService _votingService;
        private readonly IHTTPService _httpService;

        public VotingController(VotereumContext context, IConfiguration configuration, IVotingService votingservice, IHTTPService httpservice)
        {
            _context = context;
            _configuration = configuration;
            _votingService = votingservice;
            _httpService = httpservice;
        }

        [HttpGet(EndpointsNames.GetVoting)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public async Task<ActionResult<VotingData>> GetVoting(int VotingId)
        {
            VotingData response;
            try
            {
                response =  _votingService.GetVoting(VotingId);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpGet(EndpointsNames.GetUserVotings)]
        [Authorize(Roles = RoleAccessRights.All)]
        public async Task<ActionResult<VotingsResponse>> GetUserVotings(int UserId)
        {
            VotingsResponse response;
            try
            {
                response = await _votingService.GetUserVotings(UserId);
                if (response.errorCode != 0)
                {
                    return _httpService.HttpResult(response.errorCode );
                }
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpGet(EndpointsNames.GetManagerUserVotings)]
        [Authorize(Roles = RoleAccessRights.Manager)]
        public ActionResult<VotingsResponse> GetManagerUserVotings(int UserId)
        {
            VotingsResponse response;
            try
            {
                response = _votingService.GetManagerUserVotings(UserId);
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
                response = await  _votingService.Vote(req.VotingId, req.UserId, req.CandidateNumber);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpPost(EndpointsNames.InsertVoting)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public async Task<ActionResult<BasicResponse>> InsertVoting([FromBody] VoteInsertReq req)
        {
            BasicResponse response;
            try
            {
                response = await _votingService.InsertVoting(req.Name, req.Description, req.TypeID, req.UserManageID);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpPost(EndpointsNames.UpdateVoting)]
        [Authorize(Roles = RoleAccessRights.AdminAndManager)]
        public ActionResult<BasicResponse> UpdateVoting([FromBody] VoteInsertReq req)        
        {
            BasicResponse response;
            try
            {
                response = _votingService.UpdateVoting(req.UpdateId, req.Name, req.Description, req.UserManageID);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpPost("UpdateVote")]
        [Authorize(Roles = "Manager")]
        public ActionResult<BasicResponse> UpdateVote([FromBody] VoteInsertReq req)
        {
            BasicResponse response;
            try
            {
                response = _votingService.UpdateVoting(req.UpdateId, req.Name, req.Description, req.UserManageID);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpPost(EndpointsNames.AddCandidates)]
        [Authorize(Roles = "Manager")]
        public async Task<ActionResult<BasicResponse>> AddCandidates (AddCandidatesReq updateCandidates)
        {
            BasicResponse response;
            try
            {
                 response = await _votingService.AddCandidates(updateCandidates.CandidatesList, updateCandidates.UserId);                
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            if (response.errorCode > 0)
            {
                return _httpService.HttpResult(response.errorCode, response.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpGet(EndpointsNames.GetVotingsByType)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public async  Task<ActionResult<VotingsResponse>> GetVotingsByType(int VotingType)
        {
            VotingsResponse response;
            try
            {
                response = await _votingService.GetVotingsByType(VotingType);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            
            return _httpService.HttpOK(response);
        }

        [HttpGet(EndpointsNames.GetSessions)]
        [Authorize(Roles = RoleAccessRights.Admin)]
        public async Task<ActionResult<SessionsResponse>> GetSessions()
        {
            SessionsResponse response;
            try
            {
                response = await _votingService.GetSessions();
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }
    }
}
