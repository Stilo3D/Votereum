using Microsoft.EntityFrameworkCore;
using Nethereum.Hex.HexTypes;
using NUnit.Framework;
using Votereum.Data;
using Votereum.Models;
using Votereum.Models.Dtos;
using Votereum.Models.Responses;
using Votereum.Models.Responses.Data;
using Votereum.Services.Interfaces;
using Account = Nethereum.Web3.Accounts.Account;
using Function = Nethereum.Contracts.Function;
using Votereum.Models.Responses.Votings;
using Votereum.Utils;

namespace Votereum.Services
{
    public class VotingService : IVotingService
    {
        private readonly VotereumContext _context;
        private readonly IConfiguration _configuration;
        private readonly CheckVotingStatusService _statusCheckService;
        private readonly PresidentialContract _presidentialContract;
        private readonly IErrorService _errorService;
        private readonly HexBigInteger maxGas = new HexBigInteger(6000000);

        public VotingService(VotereumContext context, IConfiguration configuration, IErrorService errorService, CheckVotingStatusService statusCheckService)
        {
            _context = context;
            _configuration = configuration;
            _errorService = errorService;
            _statusCheckService = statusCheckService;
            _presidentialContract = new PresidentialContract(_configuration);
        }
        public VotingProcedureResponse GetVoting(int UserId, int VotingId)
        {
            VotingProcedureResponse response;
            var voting = _context.Votings.Include(v => v.Type).FirstOrDefault(vote => vote.Id == VotingId);
            if (voting == null)
            {
                return _errorService.GetErrorResponse<VotingProcedureResponse>("Nie znaleziono głosowania", 404);
            }
            if (voting.ManagerId != UserId)
            {
                var user = _context.Users.Include(u => u.Role).FirstOrDefault(u => u.Id == UserId);
                if (user.Role.Id != 1)
                    return _errorService.GetErrorResponse<VotingProcedureResponse>("Nie posiadasz uprawnień do tego głosowania", 403);
            }
            if (voting.Type == null)
            {
                return _errorService.GetErrorResponse<VotingProcedureResponse>("Nie znaleziono typu głosowania", 404);
            }

            response = new VotingProcedureResponse
            {
                Id = voting.Id,
                Name = voting.Name,
                Description = voting.Description,
                TypeId = voting.TypeId,
                ManagerId = voting.ManagerId,
                StartDate = voting.StartDate,
                EndDate = voting.EndDate,
                StatusId = voting.StatusId
            };

            return response;
        }

        public async Task<VotingsResponse> GetUserVotings(int UserId)
        {
            VotingsResponse response = new VotingsResponse();
            response.votings = new List<VotingData>();
            var account = _presidentialContract.GetAccount();
            var checkActiveVoting = _presidentialContract.GetPresidentialContractFunction("anyVotingActive");

            var detectActiveVoting = await checkActiveVoting.CallAsync<bool>(account.Address, null, null, new object[0]);

            if (!detectActiveVoting)
            {
                return _errorService.GetErrorResponse<VotingsResponse>("Brak aktywnego głosowania", 404);
            }

            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            var activeVoting = _presidentialContract.GetPresidentialContractFunction("getLatestVotingId");
            var getAllResults = _presidentialContract.GetPresidentialContractFunction("getAllResults");
            var votingId = await activeVoting.CallAsync<int>(account.Address, null, null, new object[0]);
            var voting = await _context.Votings.FirstOrDefaultAsync(v => v.Id == votingId);

            if (user == null)
            {
                return _errorService.GetErrorResponse<VotingsResponse>("Użytkownik nie istnieje", 404);
            }
            if (voting != null)
            {
                object[] _input = new object[0];

                var results = await getAllResults.CallDeserializingToObjectAsync<VotingResultsDto>(account.Address, null, null, new object[] { voting.Id });
                var sum = results.Votes.Sum();
                var newVote = new VotingData
                {
                    Id = voting.Id,
                    Name = voting.Name,
                    Description = voting.Description,
                    TypeId = voting.TypeId,
                    IsVoted = _context.UserVotes.Any(vu => vu.UserId == UserId && vu.VotingId == voting.Id),
                    StartDate = voting.StartDate,
                    EndDate = voting.EndDate,
                    StatusId = voting.StatusId
                };
                foreach ((int candidateId, string name, int votes) in results.candidatesIds
                    .Zip(results.CandidatesNames, (e1, e2) => (e1, e2))
                    .Zip(results.Votes, (e1, e3) => (e1.Item1, e1.Item2, e3)))
                {
                    newVote.Results.Add(new VoteResultsData
                    {
                        CandidateNr = candidateId,
                        Name = name,
                        percentageOfVotes = sum > 0 ? (double)Math.Round(((decimal)votes / sum) * 100, 2) : 0,
                    });
                };
                response.votings.Add(newVote);
            }
            else
            {
                return _errorService.GetErrorResponse<VotingsResponse>("Nie znaleziono głosowania", 404);
            }

            return response;
        }

        public async Task<VotingResponse> GetActiveVotingProcedure(int UserId)
        {
            VotingResponse response = new VotingResponse();
            Voting voting = new();
            var account = _presidentialContract.GetAccount();
            var checkActiveVoting = _presidentialContract.GetPresidentialContractFunction("anyVotingActive");
            var detectActiveVoting = await checkActiveVoting.CallAsync<bool>(account.Address, null, null, new object[0]);

            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            var getAllResults = _presidentialContract.GetPresidentialContractFunction("getAllResults");
            CheckVotingStatusService.VotingsCheck(_context);
            if (detectActiveVoting)
            {
                var activeVoting = _presidentialContract.GetPresidentialContractFunction("getLatestVotingId");
                var votingId = await activeVoting.CallAsync<int>(account.Address, null, null, new object[0]);
                voting = await _context.Votings.FirstOrDefaultAsync(v => v.Id == votingId);
            }
            else
            {
                voting = await _context.Votings
                    .FirstOrDefaultAsync(v => v.StartDate >= DateTime.Now.AddDays(-3) && v.EndDate <= DateTime.Now.AddDays(3));
                if (!detectActiveVoting && voting == null)
                    return _errorService.GetErrorResponse<VotingResponse>("Nie znaleziono głosowania", 404);
            }
            if (voting != null)
            {
                //object[] _input = new object[0];

                var results = await getAllResults.CallDeserializingToObjectAsync<VotingResultsDto>(account.Address, null, null, new object[] { voting.Id });
                var sum = results.Votes.Sum();
                var newVote = new VotingData
                {
                    Id = voting.Id,
                    Name = voting.Name,
                    Description = voting.Description,
                    TypeId = voting.TypeId,
                    IsVoted = _context.UserVotes.Any(vu => vu.UserId == UserId && vu.VotingId == voting.Id),
                    StatusId = voting.StatusId
                };

                foreach ((int candidateId, string name, int votes) in results.candidatesIds
                    .Zip(results.CandidatesNames, (e1, e2) => (e1, e2))
                    .Zip(results.Votes, (e1, e3) => (e1.Item1, e1.Item2, e3)))
                {
                    newVote.Results?.Add(new VoteResultsData
                    {
                        CandidateNr = candidateId,
                        Name = name,
                        percentageOfVotes = sum > 0 ? (double)Math.Round(((decimal)votes / sum) * 100, 2) : 0,
                    });
                };

                response.voting = newVote;
            }
            return response;
        }

        public async Task<VotingResults> GetVotingResults(int UserId, int VotingId)
        {
            VotingResults response = new VotingResults();
            var account = _presidentialContract.GetAccount();
            var getAllResultsFun = _presidentialContract.GetPresidentialContractFunction("getAllResults");
            var foundVoting = await _context.Votings.FirstOrDefaultAsync(v => v.Id == VotingId);
            var user = await _context.Users.FirstOrDefaultAsync(user => user.Id == UserId);
            if (user?.RoleId! != 1 && foundVoting?.ManagerId != UserId)
                return _errorService.GetErrorResponse<VotingResults>("Brak wystarczających uprawnień", 401);

            if (foundVoting != null)
            {
                object[] _input = new object[0];
                var results = await getAllResultsFun.CallDeserializingToObjectAsync<VotingResultsDto>(account.Address, null, null, new object[] { VotingId });
                var sum = results.Votes.Sum();
                var parsedVoting = new VotingResults
                {
                    Name = foundVoting.Name,
                    StartDate = foundVoting.StartDate,
                    EndDate = foundVoting.EndDate,
                };

                foreach ((int candidateId, string name, int votes) in results.candidatesIds
                    .Zip(results.CandidatesNames, (e1, e2) => (e1, e2))
                    .Zip(results.Votes, (e1, e3) => (e1.Item1, e1.Item2, e3)))
                {
                    parsedVoting.Results.Add(new VoteResultsData
                    {
                        CandidateNr = candidateId,
                        Name = name,
                        percentageOfVotes = sum > 0 ? (double)Math.Round(((decimal)votes / sum) * 100, 2) : 0,
                        votes = votes
                    }); ;
                };
                response = parsedVoting;
            }
            else return _errorService.GetErrorResponse<VotingResults>("Nie znaleziono głosowania", 404);

            return response;
        }

        public VotingsResponse GetManagerUserVotings(int UserId)
        {
            VotingsResponse response = new VotingsResponse();
            response.votings = new List<VotingData>();
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            if (user == null)
                return _errorService.GetErrorResponse<VotingsResponse>("Użytkownik nie istnieje", 404);

            var votings = _context.Votings
                .Include(v => v.Type)
                .Where(u => u.ManagerId == UserId)
                .ToList()
                .OrderBy(voting => voting.StatusId)
                .ThenByDescending(voting => voting.EndDate);

            foreach (var voting in votings)
            {
                response.votings.Add(new VotingData
                {
                    Id = voting.Id,
                    Name = voting.Name,
                    Description = voting.Description,
                    TypeId = voting.TypeId,
                    TypeName = voting.Type.Name,
                    EndDate = voting.EndDate,
                    StatusId = voting.StatusId,
                    StatusName = _context.VotingStatuses.FirstOrDefault(v => v.Id == voting.StatusId)?.Name,
                });
            }
            return response;

        }

        public bool IncrementVotingStatus(int votingId)
        {
            var voting = _context.Votings.FirstOrDefault(v => v.Id == votingId);

            if (voting == null) return false;
            voting.StatusId++;
            _context.SaveChanges();
            return true;
        }

        public async Task<BasicResponse> InsertVoting(string Name, string Description, int TypeId, int ManagerId)
        {
            BasicResponse response = new BasicResponse();
            var createVoting = _presidentialContract.GetPresidentialContractFunction("addVoting");
            var getVotingId = _presidentialContract.GetPresidentialContractFunction("getLatestVotingId");
            var account = _presidentialContract.GetAccount();
            var CLEARSMARTCONTRACTSTATE = await _presidentialContract.GetPresidentialContractFunction("clearState").SendTransactionAndWaitForReceiptAsync(account.Address, new HexBigInteger(4000000), new HexBigInteger(0), null);
            var createVotingTx = await createVoting.SendTransactionAndWaitForReceiptAsync(account.Address, new HexBigInteger(4000000), new HexBigInteger(0), null);
            var dbTransaction = _context.Database.BeginTransaction();


            // _context.Database.ExecuteSqlRaw("TRUNCATE TABLE [VoteUsers]");
            //_context.Database.ExecuteSqlRaw("TRUNCATE TABLE [Votings]");
            if (createVotingTx.Status.Value == new HexBigInteger(1))
            {
                object[] _input = new object[0];
                var votingId = await getVotingId.CallAsync<int>(account.Address, null, null, _input);
                // _context.Database.ExecuteSqlRaw("TRUNCATE TABLE [Votings]");
                //_context.Database.ExecuteSqlRaw("TRUNCATE TABLE [VoteUsers]");
                _context.Votings.Add(new Voting { Id = votingId, Name = Name, Description = Description, TypeId = TypeId, ManagerId = ManagerId, StatusId = 0 });
                _context.SaveChanges();
                response.Message = "Głosowanie utworzone pomyślnie!";
                dbTransaction.Commit();
            }
            else
            {
                return _errorService.GetErrorResponse<BasicResponse>("Dodawanie głosowania zakończone błędem", 400);
            }
            return response;

        }

        public BasicResponse UpdateVoting(int UserId, int UpdateVotingId, string Name, string Description, int ManagerId)
        {
            BasicResponse response = new BasicResponse();
            var voting = _context.Votings.FirstOrDefault(v => v.Id == UpdateVotingId);
            if (voting == null)
                return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono głosowania", 404);

            var user = _context.Users.Include(u => u.Role).FirstOrDefault(u => u.Id == UserId);
            if (user.Role.Id != 1)
                return _errorService.GetErrorResponse<VotingProcedureResponse>("Nie posiadasz uprawnień do tego głosowania", 403);
            if (voting.StatusId != 3)
            {
                voting.Name = Name;
                voting.Description = Description;
                voting.ManagerId = ManagerId;
                _context.SaveChanges();
                response.Message = "Głosowanie zapisane pomyślnie!";
            }
            else return _errorService.GetErrorResponse<BasicResponse>("Nie można edytować zamkniętych głosowań", 400);


            return response;
        }

        public BasicResponse UpdateVotingAsManager(int UserId, int VotingId, string Name, string Description, DateTime StartDate, DateTime EndDate)
        {
            BasicResponse response = new BasicResponse();
            var voting = _context.Votings.FirstOrDefault(v => v.Id == VotingId);
            if (voting == null)
                return _errorService.GetErrorResponse<BasicResponse>("Nie znaleziono głosowania", 404);
            if (StartDate > EndDate)
                return _errorService.GetErrorResponse<BasicResponse>("Błędna data rozpoczęcia i zakończenia głosowania", 502);

            var user = _context.Users.Include(u => u.Role).FirstOrDefault(u => u.Id == UserId);
            if (user.Id != voting.ManagerId)
                return _errorService.GetErrorResponse<VotingProcedureResponse>("Nie posiadasz uprawnień do tego głosowania", 403);

            if (voting.StatusId != 3)
            {
                voting.Name = Name;
                voting.Description = Description;
                voting.StartDate = StartDate;
                voting.EndDate = EndDate;
                _context.SaveChanges();
                response.Message = "Głosowanie zapisane pomyślnie!";
            }
            else return _errorService.GetErrorResponse<BasicResponse>("Nie można edytować zamkniętych głosowań", 400);


            return response;
        }

        public async Task<BasicResponse> Vote(int VotingId, int UserId, int CandidateNumber)
        {
            BasicResponse response = new BasicResponse();
            var user = _context.Users.FirstOrDefault(u => u.Id == UserId);
            var voting = _context.Votings.FirstOrDefault(v => v.Id == VotingId);
            var voteMethod = _presidentialContract.GetPresidentialContractFunction("vote");
            var account = _presidentialContract.GetAccount();
            var dbTransaction = _context.Database.BeginTransaction();

            if (user == null || voting == null)
                return _errorService.GetErrorResponse<BasicResponse>("Wystąpił błąd podczas głosowania", 404);

            if (user.RoleId != 3 && (voting.TypeId == 2 || voting.TypeId == 3))
                return _errorService.GetErrorResponse<BasicResponse>("Nie masz uprawnień do oddania głosu w tym głosowaniu", 400);

            if (_context.UserVotes.Any(vu => vu.UserId == UserId && vu.VotingId == voting.Id))
                return _errorService.GetErrorResponse<BasicResponse>("Głos został już oddany", 400);

            string dataTohash = user.Name + user.Surname + user.Pesel + user.Id;
            var transaction = await voteMethod.SendTransactionAndWaitForReceiptAsync(account.Address, maxGas, new HexBigInteger(0), null, new object[] { CandidateNumber, Hasher.HashValue(dataTohash) });
            if (transaction.Status.Value == new HexBigInteger(1))
            {
                response.Message = "Zagłosowano pomyślnie";
                _context.UserVotes.Add(new VoteUser { UserId = UserId, VotingId = VotingId });
                _context.SaveChanges();
                dbTransaction.Commit();
            }
            else
                return _errorService.GetErrorResponse<BasicResponse>("Wystąpił błąd podczas głosowania", 400);

            return response;
        }

        public async Task<BasicResponse> AddCandidates(string[] Candidates, int? UserId)
        {
            BasicResponse response = new BasicResponse();
            var addCandidatesFun = _presidentialContract.GetPresidentialContractFunction("addCandidates");
            var latestVotingIdFun = _presidentialContract.GetPresidentialContractFunction("getLatestVotingId");
            var account = _presidentialContract.GetAccount();

            var latestVotingId = await latestVotingIdFun.CallAsync<int>(account.Address, null, null, new object[0]);
            var foundVoting = _context.Votings.FirstOrDefault(voting => voting.Id == latestVotingId);

            if (!(foundVoting?.ManagerId == UserId))
                return _errorService.GetErrorResponse<BasicResponse>("Brak uprawnień do dodawania kandydatów", 401);
            if (foundVoting.StatusId != 0) throw new Exception();

            var addCandidatesToState = await addCandidatesFun.SendTransactionAndWaitForReceiptAsync(account.Address, maxGas, new HexBigInteger(0), null, new object[] { Candidates });

            if (IncrementVotingStatus(foundVoting.Id) && addCandidatesToState.Status.Value == new HexBigInteger(1))
                response.Message = "Kandydaci dodani pomyślnie";
            else
                return _errorService.GetErrorResponse<BasicResponse>("Wystąpił błąd podczas dodawania kandydatów", 400);

            return response;
        }

        public async Task<BasicResponse> OpenVoting(int UserId, int VotingId)
        {
            BasicResponse response = new BasicResponse();
            var foundVoting = _context.Votings.FirstOrDefault(voting => voting.Id == VotingId);

            if (foundVoting.StatusId != 1 || foundVoting == null)
                return _errorService.GetErrorResponse<BasicResponse>("To głosowanie nie może zostać otwarte", 404);
            if (!(foundVoting?.ManagerId == UserId))
                return _errorService.GetErrorResponse<BasicResponse>("Brak uprawnień do otwarcia głosowania", 403);

            var openVoting = _presidentialContract.GetPresidentialContractFunction("openVoting");
            var account = _presidentialContract.GetAccount();
            var transaction = await openVoting.SendTransactionAndWaitForReceiptAsync(account.Address, maxGas, new HexBigInteger(0), null, new object[0]);

            if (transaction.Status.Value == new HexBigInteger(1))
            {
                IncrementVotingStatus(VotingId);
                response.Message = "Głosowanie otwarte pomyślnie";
            }
            else
                return _errorService.GetErrorResponse<BasicResponse>("Wystąpił błąd podczas otwierania głosowania", 404);

            return response;
        }

        public async Task<BasicResponse> CloseVoting(int UserId, int VotingId)
        {
            BasicResponse response = new BasicResponse();
            var foundVoting = _context.Votings.FirstOrDefault(voting => voting.Id == VotingId);

            if (foundVoting.StatusId != 2 || foundVoting == null)
                return _errorService.GetErrorResponse<BasicResponse>("To głosowanie nie może zostać zamknięte", 404);
            if (!(foundVoting?.ManagerId == UserId))
                return _errorService.GetErrorResponse<BasicResponse>("Brak uprawnień do zamknięcia głosowania", 403);

            var openVoting = _presidentialContract.GetPresidentialContractFunction("closeVoting");
            var account = _presidentialContract.GetAccount();
            var transaction = await openVoting.SendTransactionAndWaitForReceiptAsync(account.Address, maxGas, new HexBigInteger(0), null, new object[0]);

            if (transaction.Status.Value == new HexBigInteger(1))
            {
                IncrementVotingStatus(VotingId);
                response.Message = "Głosowanie zamknięte pomyślnie";
            }
            else
                return _errorService.GetErrorResponse<BasicResponse>("Wystąpił błąd podczas zamykania głosowania", 404);

            return response;
        }

        public async Task<VotingsResponse> GetVotingsByType(int VotingType)
        {
            VotingsResponse response = new VotingsResponse();
            response.votings = new List<VotingData>();

            var Votings = _context.Votings.Include(v => v.Type).Where(u => u.TypeId == VotingType).OrderBy(v => v.StatusId).ThenByDescending(v => v.EndDate).ToList();
            if (Votings.Count == 0)
                return _errorService.GetErrorResponse<VotingsResponse>("Nie znaleziono głosowania", 404);

            foreach (var voting in Votings)
            {
                response.votings.Add(new VotingData
                {
                    Id = voting.Id,
                    Name = voting.Name,
                    Description = voting.Description,
                    TypeId = voting.TypeId,
                    TypeName = voting.Type.Name,
                    StartDate = voting.StartDate,
                    StatusId = voting.StatusId,
                    ManagerId = voting.ManagerId,
                    EndDate = voting.EndDate,
                });
            }
            return response;
        }
    }
}
