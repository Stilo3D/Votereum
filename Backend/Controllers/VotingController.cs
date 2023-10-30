using Azure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Org.BouncyCastle.Ocsp;
using Votereum.Data;
using Votereum.Models.Requests;
using Votereum.Models.Responses;
using Votereum.Services.Interfaces;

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

        [HttpGet("GetUserVotes")]
        [Authorize]
        public async Task<ActionResult<VotesResponse>> GetUserVotes(int UserId)
        {
            VotesResponse response;
            try
            {
                response = await _votingService.GetUserVotes(UserId);
                if (response.errorCode != 0)
                {
                    return _httpService.HttpResult(response.errorCode, response.Message);
                }
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpGet("GetManagerUserVotes")]
        [Authorize(Roles = "Manager")]
        public ActionResult<VotesResponse> GetManagerUserVotes(int UserId)
        {
            VotesResponse response;
            try
            {
                response = _votingService.GetManagerUserVotes(UserId);                
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpPost("Vote")]
        [Authorize]
        public async Task<ActionResult<BasicResponse>> Vote([FromBody] VoteReq req)
        {
            BasicResponse response;
            try
            {
                response = await  _votingService.Vote(req.VoteId, req.UserId, req.CandidateNumber);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpPost("InsertVote")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<BasicResponse>> InsertVote([FromBody] VoteInsertReq req)
        {
            BasicResponse response;
            try
            {
                response = await _votingService.InsertVotes(req.Name, req.Description, req.TypeID, req.UserManageID);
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
                response = _votingService.UpdateVotes(req.UpdateId, req.Name, req.Description, req.TypeID, req.UserManageID, req.StartDate, req.EndDate);
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            return _httpService.HttpOK(response);
        }

        [HttpPost("AddCandidates")]
        [Authorize(Roles = "Manager")]
        public async Task<ActionResult<AddCandidatesReq>> AddCandidates(List<string> candidates)
        {
            BasicResponse response;
            try
            {
                response = await _votingService.AddCandidates(candidates);                
            }
            catch (Exception ex)
            {
                return _httpService.HttpResult(500, ex.Message);
            }
            
            return _httpService.HttpOK(response);
        }

        //[HttpGet("GetVoteCandidates")]
        //[Authorize]
        //public async Task<ActionResult<CandidatesResponse>> GetVoteCandidates(int VoteId)
        //{
        //    CandidatesResponse response;
        //    try
        //    {
        //        response = await _votingService.GetVoteCandidates(VoteId);
        //    }
        //    catch (Exception ex)
        //    {
        //        return _httpService.HttpResult(500, ex.Message);
        //    }
        //    return _httpService.HttpOK(response);
        //}

        //[HttpGet("GetVoteResults")]
        //[Authorize]
        //public async Task<ActionResult<VoteResultsResponse>> GetVoteResults(int VoteId)
        //{
        //    VoteResultsResponse response;
        //    try
        //    {
        //        response = await _votingService.GetVoteResults(VoteId);
        //    }
        //    catch (Exception ex)
        //    {
        //        return _httpService.HttpResult(500, ex.Message);
        //    }
        //    return _httpService.HttpOK(response);
        //}
    }
}
