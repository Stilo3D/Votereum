using Microsoft.EntityFrameworkCore;
using Nethereum.Contracts.QueryHandlers.MultiCall;
using Nethereum.Hex.HexTypes;
using Nethereum.Web3;
using Votereum.Data;
using Votereum.Models;
using Votereum.Models.Responses;
using Votereum.Models.Responses.Data;
using Votereum.Services.Interfaces;
using Nethereum.Web3;
using Nethereum.Web3.Accounts;
using Nethereum.Hex.HexTypes;
using Nethereum.ABI.FunctionEncoding.Attributes;
using Nethereum.Util;
using Nethereum.Contracts;
using Nethereum.Contracts.Extensions;
using Nethereum.Model;
using Account = Nethereum.Web3.Accounts.Account;
using static System.Runtime.InteropServices.JavaScript.JSType;
using Function = Nethereum.Contracts.Function;
using Nethereum.RPC.Eth.DTOs;
using System.Numerics;
using Microsoft.EntityFrameworkCore.Metadata.Internal;

namespace Votereum.Services
{
    public class VotingService : IVotingService
    {
        private readonly VotereumContext _context;
        private readonly IConfiguration _configuration;

        public VotingService(VotereumContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        public VotesResponse GetUserVotes(int UserId)
        {
            VotesResponse response = new VotesResponse();
            response.votes = new List<VoteData>();
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            if (user == null)
            {
                response.Message = "Użytkownik nie istnieje";
                response.errorCode = 404;
                return response;
            }
            var votes = _context.Votes.Include(v => v.Type).Where(u => (u.TypeID == 1) || (u.TypeID != 1 && user.RoleId == 3)).ToList(); //RoleID=3 dla posła
            foreach (var vote in votes)
            {
                response.votes.Add(new VoteData
                {
                    Id = vote.Id,
                    Name = vote.Name,
                    Description = vote.Description,
                    TypeID = vote.TypeID,
                    TypeName = vote.Type.Name,
                    IsVoted = _context.VoteUsers.Any(vu => vu.UserID == UserId && vu.VoteID == vote.Id),
                    StartDate = vote.StartDate,
                    EndDate = vote.EndDate,
                    IsStarted = vote.StartDate < DateTime.Now,
                    IsExpire = vote.EndDate < DateTime.Now
                });
            }
            return response;
        }
        public VotesResponse GetManageUserVotes(int UserId)
        {
            VotesResponse response = new VotesResponse();
            response.votes = new List<VoteData>();
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            if (user == null)
            {
                response.Message = "Użytkownik nie istnieje";
                response.errorCode = 404;
                return response;
            }
            var votes = _context.Votes.Include(v => v.Type).Where(u => u.UserManageID == UserId).ToList();
            foreach (var vote in votes)
            {
                response.votes.Add(new VoteData
                {
                    Id = vote.Id,
                    Name = vote.Name,
                    Description = vote.Description,
                    TypeID = vote.TypeID,
                    TypeName = vote.Type.Name,
                    StartDate = vote.StartDate,
                    EndDate = vote.EndDate,
                });
            }
            return response;

        }

        public Contract GetContract()
        {
            //var abi = _configuration["Contract:abi"];
            var abi = @"[
	{
		""inputs"": [
			{
				""internalType"": ""string[]"",
				""name"": ""candidatesList"",
				""type"": ""string[]""
			}
		],
		""name"": ""addCandidates"",
		""outputs"": [
			{
				""internalType"": ""string"",
				""name"": """",
				""type"": ""string""
			}
		],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""addVoting"",
		""outputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""clearState"",
		""outputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""closeVoting"",
		""outputs"": [
			{
				""internalType"": ""string"",
				""name"": """",
				""type"": ""string""
			}
		],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""openVoting"",
		""outputs"": [
			{
				""internalType"": ""string"",
				""name"": """",
				""type"": ""string""
			}
		],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""constructor""
	},
	{
		""inputs"": [
			{
				""internalType"": ""string"",
				""name"": ""name"",
				""type"": ""string""
			}
		],
		""name"": ""vote"",
		""outputs"": [
			{
				""internalType"": ""string"",
				""name"": """",
				""type"": ""string""
			}
		],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""getAllResults"",
		""outputs"": [
			{
				""internalType"": ""string[]"",
				""name"": """",
				""type"": ""string[]""
			},
			{
				""internalType"": ""uint256[]"",
				""name"": """",
				""type"": ""uint256[]""
			}
		],
		""stateMutability"": ""view"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""getLatestVotingId"",
		""outputs"": [
			{
				""internalType"": ""uint256"",
				""name"": """",
				""type"": ""uint256""
			}
		],
		""stateMutability"": ""view"",
		""type"": ""function""
	}
]";
            var privatek = _configuration["Contract:privateKey"];
            string net = _configuration["Contract:apiAddress"] + _configuration["Contract:apiKey"];
            var account = new Account(privatek);
            var web3 = new Web3(account, net);
            var contract = web3.Eth.GetContract(abi, _configuration["Contract:contractAddress"]);
            return contract;
        }

        public Function GetFunction(string functionName)
        {
            return GetContract().GetFunction(functionName);
        }
        public Account GetAccount()
        {
            var account = new Account(_configuration["Contract:privateKey"]);
            return account;
        }
        public async Task<BasicResponse> InsertVotes(string Name, string Description, int TypeId, int UserManageID)
        {
            BasicResponse response = new BasicResponse();
            var createVoting = GetFunction("addVoting");
            var getVotingId = GetFunction("getLatestVotingId");
            var account = GetAccount();
            var CLEARSMARTCONTRACTSTATE = await GetFunction("clearState").SendTransactionAndWaitForReceiptAsync(account.Address, new HexBigInteger(4000000), new HexBigInteger(0), null);

            /*if (StartDate > EndDate)
            {
                response.Message = "Data rozpoczęcia nie może być poźniejsza niż zakończenia";
                response.errorCode = 400;
                return response;
            }*/
            var transaction = await createVoting.SendTransactionAndWaitForReceiptAsync(account.Address, new HexBigInteger(4000000), new HexBigInteger(0), null);
            if (transaction.Status.Value == new HexBigInteger(1)) //if tx successed
            {
                object[] _input = new object[0]; // function receive no parameters
                var votingId = await getVotingId.CallAsync<int>(account.Address, null, null, _input);

                _context.Votes.Add(new Vote {Id = votingId, Name = Name, Description = Description, TypeID = TypeId, UserManageID = UserManageID});
                _context.SaveChanges();
                response.Message = "Głosowanie zostało dodane";
            }
            else response.Message = "Dodawanie głosowania zakończone błędem";

            return response;

        }
        public BasicResponse UpdateVotes(int UpdateVoteID, string Name, string Description, int TypeID, int UserManageID, DateTime StartDate, DateTime EndDate)
        {
            BasicResponse response = new BasicResponse();
            var Vote = _context.Votes.FirstOrDefault(v => v.Id == UpdateVoteID);
            if (StartDate > EndDate)
            {
                response.Message = "Data rozpoczęcia nie może być późniejsza niż zakończenia";
                response.errorCode = 400;
                return response;
            }
            Vote.Name = Name;
            Vote.Description = Description;
            Vote.TypeID = TypeID;
            Vote.UserManageID = UserManageID;
            Vote.StartDate = StartDate;
            Vote.EndDate = EndDate;
            _context.SaveChanges();
            response.Message = "Głosowanie zostało zmodyfikowane";
            return response;

        }
        public BasicResponse Vote(int VoteId, int UserId, int CandidateNumber)
        {
            BasicResponse response = new BasicResponse();
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            var vote = _context.Votes.FirstOrDefault(v => v.Id == VoteId);
            if (user == null)
            {
                response.Message = "Użytkownik nie istnieje";
                response.errorCode = 404;
                return response;
            }
            if (vote == null)
            {
                response.Message = "Głosowanie nie istnieje";
                response.errorCode = 404;
                return response;
            }
            if (user.RoleId != 3 && (vote.TypeID == 2 || vote.TypeID == 3))
            {
                response.Message = "Nie masz uprawnień do oddania głosu w tym głosowaniu";
                response.errorCode = 400;
                return response;
            }
            if (_context.VoteUsers.Any(vu => vu.UserID == UserId && vu.VoteID == vote.Id))
            {
                response.Message = "Głos został już oddany";
                response.errorCode = 400;
                return response;
            }
            _context.VoteUsers.Add(new VoteUser { UserID = UserId, VoteID = VoteId });
            _context.SaveChanges();
            response.Message = "Głos oddany";
            return response;
        }
    }
}
