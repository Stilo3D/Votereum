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
using Object = System.Object;
using System.Collections.Generic;
using Votereum.Models.Dtos;
using Microsoft.AspNetCore.Routing.Matching;
using System;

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
        public VotingData GetVoting(int VotingId)
        {
            VotingData response;
            var vote = _context.Votings.Include(v => v.Type).FirstOrDefault(vote => vote.Id == VotingId);
            if (vote != null)
            {
                response = new VotingData
                {
                    Id = vote.Id,
                    Name = vote.Name,
                    Description = vote.Description,
                    TypeID = vote.TypeID,
                    TypeName = vote.Type.Name,
                    StartDate = vote.StartDate,
                    StatusId = vote.CheckStatus(),
                    ManagerId = vote.ManagerID,
                    EndDate = vote.EndDate,
                };
            }
            else return null;
            return response;
        }

        public async Task<VotingsResponse> GetUserVotings(int UserId)
        {
            VotingsResponse response = new VotingsResponse();
            response.votings = new List<VotingData>();
            var account = GetAccount();
            //var VotingsData = _context.Votings.Include(v => v.Type).Where(u => (u.TypeID == 1) || (u.TypeID != 1 && user.RoleId == 3)).ToList(); //RoleID=3 dla posła
            var checkActiveVoting = GetFunction("anyVotingActive");

            var detectActiveVoting = await checkActiveVoting.CallAsync<bool>(account.Address, null, null, new object[0]);

            if (!detectActiveVoting)
            {
                response.Message = "Brak aktywnego głosowania";
                response.errorCode = 404;
                return response;
            }

            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            var activeVoting = GetFunction("getLatestVotingId");
            var getAllResults = GetFunction("getAllResults");
            var votingId = await activeVoting.CallAsync<int>(account.Address, null, null, new object[0]);
            var vote = await _context.Votings.FirstOrDefaultAsync(v => v.Id == votingId);

            if (user == null)
            {
                response.Message = "Użytkownik nie istnieje";
                response.errorCode = 404;
                return response;
            }
            if (vote != null)
            {
                object[] _input = new object[0];
                //foreach (var vote in VotingsData)
                //{
                var results = await getAllResults.CallDeserializingToObjectAsync<VotingResultsDto>(account.Address, null, null, new object[] { vote.Id });
                var sum = results.Votes.Sum();
                var newVote = new VotingData
                {
                    Id = vote.Id,
                    Name = vote.Name,
                    Description = vote.Description,
                    TypeID = vote.TypeID,
                    IsVoted = _context.VoteUsers.Any(vu => vu.UserID == UserId && vu.VoteID == vote.Id),
                    StartDate = vote.StartDate,
                    EndDate = vote.EndDate,
                    StatusId = vote.CheckStatus()
                };
                foreach ((int candidateId, string name, int Votings) in results.candidatesIds
                    .Zip(results.CandidatesNames, (e1, e2) => (e1, e2))
                    .Zip(results.Votes, (e1, e3) => (e1.Item1, e1.Item2, e3)))
                {
                    newVote.Results.Add(new VoteResultsData
                    {
                        CandidateNr = candidateId,
                        Name = name,
                        VotesPercetage = sum > 0 ? (double)Math.Round(((decimal)Votings / sum) * 100, 2) : 0,
                    }); ;
                };
                response.votings.Add(newVote);
            }
            else
            {
                response.Message = "Brak głosowań w bazie danych";
                response.errorCode = 404;
                return response;
            }
            //}
            return response;
        }

        public VotingsResponse GetManagerUserVotings(int UserId)
        {
            VotingsResponse response = new VotingsResponse();
            response.votings = new List<VotingData>();
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            if (user == null)
            {
                response.Message = "Użytkownik nie istnieje";
                response.errorCode = 404;
                return response;
            }

            var Votings = _context.Votings.Include(v => v.Type).Where(u => u.ManagerID == UserId).ToList();
            foreach (var vote in Votings)
            {
                response.votings.Add(new VotingData
                {
                    Id = vote.Id,
                    Name = vote.Name,
                    Description = vote.Description,
                    TypeID = vote.TypeID,
                    TypeName = vote.Type.Name,
                    EndDate = vote.EndDate,
                    StatusId = vote.CheckStatus(),
                });
            }
            return response;

        }

        public Function GetFunction(string functionName)
        {
            return VoteContract.GetContract(_configuration).GetFunction(functionName);
        }

        public Account GetAccount()
        {
            var account = new Account(_configuration["Contract:privateKey"]);
            return account;
        }
        public async Task<BasicResponse> InsertVoting(string Name, string Description, int TypeId, int UserManageID)
        {
            BasicResponse response = new BasicResponse();
            var createVoting = GetFunction("addVoting");
            var getVotingId = GetFunction("getLatestVotingId");
            var account = GetAccount();

            //clear state
            var CLEARSMARTCONTRACTSTATE = await GetFunction("clearState").SendTransactionAndWaitForReceiptAsync(account.Address, new HexBigInteger(4000000), new HexBigInteger(0), null);
            //end clear state
            DateTime Date = DateTime.Now.Date;
            DateTime StartDate = Date.AddMonths(3);
            DateTime EndDate = Date.AddMonths(3).AddHours(23).AddMinutes(59).AddSeconds(59);
            if (StartDate > EndDate)
            {
                response.Message = "Data rozpoczęcia nie może być poźniejsza niż zakończenia";
                response.errorCode = 400;
                return response;
            }
            var createVotingTx = await createVoting.SendTransactionAndWaitForReceiptAsync(account.Address, new HexBigInteger(4000000), new HexBigInteger(0), null);

            if (createVotingTx.Status.Value == new HexBigInteger(1))
            {
                object[] _input = new object[0];
                var votingId = await getVotingId.CallAsync<int>(account.Address, null, null, _input);

                //_context.Votings.Add(new Voting { Id = _context.Votings.Count()+1, Name = Name, Description = Description, TypeID = TypeId, ManagerID = UserManageID, StartDate = StartDate, EndDate = EndDate });
                _context.Votings.Add(new Voting { Id = votingId, Name = Name, Description = Description, TypeID = TypeId, ManagerID = UserManageID, StartDate = StartDate, EndDate = EndDate });
                _context.SaveChanges();
                response.Message = "Głosowanie zostało dodane";
                List<string> can = new List<string> { "KAMIŃSKI Paweł", "KONOPKO Sylwia", "WIŚNIEWSKI Robert", "ZAWADZKA Magdalena" };

                //await AddCandidates(can);
                //await OpenVote();

            }
            else response.Message = "Dodawanie głosowania zakończone błędem";


            return response;

        }
        public BasicResponse UpdateVoting(int UpdateVoteID, string Name, string Description, int UserManageID)
        {
            BasicResponse response = new BasicResponse();
            var Vote = _context.Votings.FirstOrDefault(v => v.Id == UpdateVoteID);
            //if (StartDate > EndDate)
            //{
            //    response.Message = "Data rozpoczęcia nie może być późniejsza niż zakończenia";
            //    response.errorCode = 400;
            //    return response;
            //}
            Vote.Name = Name;
            Vote.Description = Description;
            Vote.ManagerID = UserManageID;
            //Vote.StartDate = StartDate;
            //Vote.EndDate = EndDate;
            _context.SaveChanges();
            response.Message = "Głosowanie zostało zmodyfikowane";
            return response;

        }
        public async Task<BasicResponse> Vote(int VoteId, int UserId, int CandidateNumber)
        {
            BasicResponse response = new BasicResponse();
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            var vote = _context.Votings.FirstOrDefault(v => v.Id == VoteId);
            var voteMethod = GetFunction("vote");
            var account = GetAccount();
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
            //var transaction = await voteMethod.SendTransactionAndWaitForReceiptAsync(account.Address, new HexBigInteger(4000000), new HexBigInteger(0), null, new object[] { CandidateNumber });
            //if (transaction.Status.Value == new HexBigInteger(1))
            //{
            //    response.Message = "Zagłosowano pomyślnie";
            //}
            _context.VoteUsers.Add(new VoteUser { UserID = UserId, VoteID = VoteId });
            _context.SaveChangesAsync();
            response.Message = "Głos oddany";
            return response;
        }

        public async Task<BasicResponse> AddCandidates(string[] Candidates, int UserId)
        {
            BasicResponse response = new BasicResponse();
            var addCandidatesFun = GetFunction("addCandidates");
            var latestVotingIdFun = GetFunction("getLatestVotingId");
            var account = GetAccount();

            var latestVotingId = await latestVotingIdFun.CallAsync<int>(account.Address, null, null, new object[0]);
            var foundVoting = _context.Votings.FirstOrDefault(voting => voting.Id == latestVotingId);
            
            if (!(foundVoting?.ManagerID == UserId))
            {
                response.Message = "Brak uprawnień do dodawania kandydatów";
                response.errorCode = 401;
            }
            var addCandidatesToState = await addCandidatesFun.SendTransactionAndWaitForReceiptAsync(account.Address, new HexBigInteger(4000000), new HexBigInteger(0), null, new object[] { Candidates });

            if (addCandidatesToState.Status.Value == new HexBigInteger(1))
                response.Message = "Kandydaci dodani pomyślnie";
            else
            {
                response.Message = "Wystąpił błąd podczas dodawania kandydatów";
                response.errorCode = 400;
            }
            return response;
        }

        public async Task<BasicResponse> OpenVote()
        {
            BasicResponse response = new BasicResponse();
            var openVoting = GetFunction("openVoting");
            var account = GetAccount();
            var transaction = await openVoting.SendTransactionAndWaitForReceiptAsync(account.Address, new HexBigInteger(4000000), new HexBigInteger(0), null, new object[0]);
            return response;
        }

        public async Task<VotingsResponse> GetVotingsByType(int VotingType)
        {
            VotingsResponse response = new VotingsResponse();
            response.votings = new List<VotingData>();

            var Votings = _context.Votings.Include(v => v.Type).Where(u => u.TypeID == VotingType).ToList();
            foreach (var vote in Votings)
            {
                response.votings.Add(new VotingData
                {
                    Id = vote.Id,
                    Name = vote.Name,
                    Description = vote.Description,
                    TypeID = vote.TypeID,
                    TypeName = vote.Type.Name,
                    StartDate = vote.StartDate,
                    StatusId = vote.CheckStatus(),
                    ManagerId = vote.ManagerID,
                    EndDate = vote.EndDate,
                });
            }
            return response;
        }

        public async Task<SessionsResponse> GetSessions()
        {
            SessionsResponse response = new SessionsResponse();
            response.sessions = new List<SessionData>();
            var Sessions = _context.Sessions.ToList();
            foreach (var session in Sessions)
            {
                response.sessions.Add(new SessionData
                {
                    Id = session.Id,
                    Name = session.Name,
                    Description = session.Description,
                    StatusId = session.Status,
                    DateTime = session.DateTime,
                });
            }
            return response;
        }
    }
}
