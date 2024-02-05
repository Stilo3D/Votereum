using Microsoft.AspNetCore.Mvc;
using Moq;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Text;
using System.Threading.Tasks;
using Votereum.Controllers;
using Votereum.Models.Requests;
using Votereum.Models.Responses.Users;
using Votereum.Models.Responses;
using Votereum.Services.Interfaces;
using Votereum.Models;
using Microsoft.AspNetCore.Http;
using Votereum.Data;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Votereum.Services;
using Microsoft.EntityFrameworkCore;
using System.Composition;
using Microsoft.Extensions.Logging;
using static System.Runtime.InteropServices.JavaScript.JSType;
using System.Diagnostics;
using Votereum.Models.Responses.Votings;
using System.Security.Claims;
using Votereum.Models.Responses.Data;
using NBitcoin.Secp256k1;

namespace VotereumTest
{
    public class Tests
    {
        private readonly Mock<IConfiguration> _configurationMock = new Mock<IConfiguration>();
        private readonly HTTPService _httpService = new HTTPService();
        private readonly IErrorService _errorService = new ErrorService();
        private readonly IUserService _userService;
        private readonly ISessionService _sessionService;
        private readonly IVotingService _votingService;
        private readonly UsersController _usersController;
        private readonly VotingController _votingController;
        private readonly SessionsController _sessionController;
        private readonly Mock<CheckVotingStatusService> _checkVotingStatusService;
        private readonly DefaultHttpContext _httpContext;

        private readonly VotereumContext _context;
        public Tests()
        {
            var configuration = new ConfigurationBuilder()
               .SetBasePath(Directory.GetCurrentDirectory())
               .AddJsonFile("appsettings.Test.json")
               .Build();

            var optionsBuilder = new DbContextOptionsBuilder<VotereumContext>()
                .UseSqlServer(configuration.GetConnectionString("DBConnection"));

            _context = new VotereumContext(optionsBuilder.Options);
            _context.Database.EnsureDeleted();
            _context.Database.EnsureCreated();
            CreateDB();
            var serviceProvider = new Mock<IServiceProvider>();
            var logger = new Mock<ILogger<CheckVotingStatusService>>();
            _checkVotingStatusService = new Mock<CheckVotingStatusService>(MockBehavior.Strict,serviceProvider.Object,logger.Object);
            _userService = new UserService(_context, configuration, _errorService);
            _votingService = new VotingService(_context, configuration, _errorService, _checkVotingStatusService.Object);
            _sessionService = new SessionService(_context, configuration, _errorService);
            _usersController = new UsersController(_context, _configurationMock.Object, _userService, _httpService);
            _votingController = new VotingController(_context, _configurationMock.Object, _votingService, _sessionService, null, _httpService);
            _sessionController = new SessionsController(_context, _configurationMock.Object, _sessionService, _httpService);

            _httpContext = new DefaultHttpContext();
            _httpContext.User = new ClaimsPrincipal(new ClaimsIdentity(new Claim[]
            {
                new Claim(ClaimTypes.NameIdentifier, "2"),
            }));

            _votingController.ControllerContext = new ControllerContext
            {
                HttpContext = _httpContext,
            };

            _sessionController.ControllerContext = new ControllerContext
            {
                HttpContext = _httpContext,
            };
        }

        [Fact]
        public async Task TestUserRegistration()
        {
            var newUser = new RegisterReq
            {
                Pesel = "91051184052",
                Name = "Test",
                Surname = "Test",
                Password = "TestoweHaslo#",
                RePassword = "TestoweHaslo#",
                IDCardNumber = "TBF939767"
            };

            var result = await _usersController.Register(newUser);

            var objectResult = Assert.IsType<OkObjectResult>(result.Result);
            Assert.Equal(StatusCodes.Status200OK, objectResult.StatusCode);
        }

        [Fact]
        public async Task TestChangePassword()
        {
            var userId = 1;
            var newPassword = "NewPassword123#";
            var rePassword = "NewPassword123#";

            var changePasswordRequest = new ResetPasswordReq
            {
                Password = newPassword,
                RePassword = rePassword,
                UserId = userId,
            };

            var result = _usersController.ChangePassword(changePasswordRequest);
            
            var okObjectResult = Assert.IsType<OkObjectResult>(result.Result);
            var changePasswordResponse = Assert.IsType<BasicResponse>(okObjectResult.Value);

            Assert.Equal(StatusCodes.Status200OK, okObjectResult.StatusCode);
        }

        [Fact]
        public async Task TestGetVotingProcedure()
        {

            var req = new
            {
                Type = 0,
                UserId = 1,
                VotingId = 1,
            };

            var result = _votingController.GetVotingProcedure(req.Type, req.VotingId);
            
            var okObjectResult = Assert.IsType<OkObjectResult>(result.Result);
            var response = Assert.IsType<VotingProcedureResponse>(okObjectResult.Value);

            Assert.Equal(StatusCodes.Status200OK, okObjectResult.StatusCode);
        }

        [Fact]
        public async Task TestAddEditSchedulePoint()
        {
            var req = new AddSchedulePointReq
            {
                Content = "12:00 - 13:00 Głosowania",
                Order = 5,
                SessionDateId = 2
            };

            var result = _sessionController.AddEditSchedulePoint(req);

            var okObjectResult = Assert.IsType<OkObjectResult>(result.Result);
            var response = Assert.IsType<BasicResponse>(okObjectResult.Value);

            Assert.Equal(StatusCodes.Status200OK, okObjectResult.StatusCode);
        }

        [Fact]
        public async Task TestVoteSessionVoting()
        {
            var req = new SessionVotingVoteReq { VotingId = 2, OptionNumber = 1 };

            var result = await _sessionController.Vote(req);

            var okObjectResult = Assert.IsType<OkObjectResult>(result.Result);
            var response = Assert.IsType<BasicResponse>(okObjectResult.Value);

            Assert.Equal(StatusCodes.Status200OK, okObjectResult.StatusCode);
        }

        public void CreateDB()
        {
            if (!_context.Roles.Any())
            {
                List<Role> roles = new List<Role>{
                new Role("Admin","Administrator"),
                new Role("Manager", "Zarządzający"),
                new Role("Envoy","Poseł"),
                new Role("User","Obywatel")
            };
                List<VotingTypes> types = new List<VotingTypes>
            {
                new VotingTypes { Name = "Prezydenckie" },
                new VotingTypes { Name = "Większość zwykła" },
                new VotingTypes { Name = "Większość absolutna" }
            };
                List<VotingStatuses> votingStatuses = new List<VotingStatuses>
            {
                new VotingStatuses {Id=0, Name= "Nierozpoczęte"},
                new VotingStatuses {Id=1, Name= "Kandydaci dodani"},
                new VotingStatuses {Id=2, Name= "Aktywne"},
                new VotingStatuses {Id=3, Name= "Zakończone"},
            };
                List<SessionVotingStatuses> sessionVotingStatuses = new List<SessionVotingStatuses>
            {
                new SessionVotingStatuses {Id=0, Name= "Nierozpoczęte"},
                new SessionVotingStatuses {Id=1, Name= "Aktywne"},
                new SessionVotingStatuses {Id=2, Name= "Zakończone"},
            };
                List<SessionStatuses> sesssionsStatuses = new List<SessionStatuses>
            {
                new SessionStatuses {Id=0, Name= "Nierozpoczęte"},
                new SessionStatuses {Id=1, Name= "Przygotowane"},
                new SessionStatuses {Id=2, Name= "Sprawdzanie obecności"},
                new SessionStatuses {Id=3, Name= "Otwarte"},
                new SessionStatuses {Id=4, Name= "Zawieszone"},
                new SessionStatuses {Id=5, Name= "Zamknięte"},
            };
                _context.Roles.AddRange(roles);
                _context.VotingTypes.AddRange(types);
                _context.VotingStatuses.AddRange(votingStatuses);
                _context.SessionVotingStatuses.AddRange(sessionVotingStatuses);
                _context.SessionStatuses.AddRange(sesssionsStatuses);
                _context.SaveChanges();
            }
            if (!_context.Users.Any() && !_context.Votings.Any() && _context.Roles.Any() && _context.VotingTypes.Any())
            {
                List<User> users = new List<User>
                {
                    new User("01234567890", "Przemysław", "Kuczynski", "Admin123#", "ADM 123456", 1,null, true),
                    new User("12345678901", "Przemysław", "Kuczyński", "Manage123#", "MAN 123123", 2,"Marszałek Sejmu RP", true, true),
                    new User("59090381676", "Łukasz", "Malinowski", "Haslo123#", "ENV 123456", 3,null, true,true),
                    new User("04282239262", "Katarzyna", "Duda", "Haslo123#", "USR 123456", 4, null,true),
                };

                foreach (var user in users)
                {
                    user.PasswordHash();
                }
                _context.Users.AddRange(users);
                _context.SaveChanges();

                List<SessionVoting> ParVotings = new List<SessionVoting>
                {
                    new SessionVoting{Name="Wybór Marszałka Sejmu RP", Description="Głosowanie za wyborem Marszałka Sejmu RP", TypeId=2, SessionId=1, Order=1},
                    new SessionVoting{Name="Wybór Marcina Kowalskiego na Wicemarszałka Sejmu RP", Description="Głosowanie za wyborem Marcina Kowalskiego na Wicemarszałka Sejmu RP", TypeId=3, SessionId=1, Order=3},
                    new SessionVoting{Name="Wybór Kamili Nowak na Wicemarszałka Sejmu RP", Description="Głosowanie za wyborem Kamili Nowak na Wicemarszałka Sejmu RP", TypeId=3, SessionId=1, Order=2}
                };
                _context.Sessions.Add(new SessionsParliament { Name = "1. Posiedzenie Sejmu X Kadencji", Description = "Zaplanowane 3 głosowania", DateTime = new DateTime(2023, 11, 13, 15, 0, 0), StatusId = 0, ManagerId = 2 });
                _context.SaveChanges();

                List<SessionDates> dates = new List<SessionDates>
                {
                    new SessionDates{ Date=DateTime.Now.Date, SessionId=1, IsActive=true},
                    new SessionDates{ Date=DateTime.Now.Date.AddDays(1), SessionId=1, IsActive=false},
                };
                _context.SessionDates.AddRange(dates);
                _context.SaveChanges();

                DateTime data = DateTime.Now.Date;
                _context.Votings.Add(new Voting { Id = 2, Name = "Wybory Prezydenta Rzeczypospolitej Polskiej w 2020 r.", Description = "Kandydaci na Prezydenta Rzeczypospolitej Polskiej", TypeId = 1, ManagerId = 2, StatusId = 3, StartDate = new DateTime(2020, 10, 10, 7, 0, 0), EndDate = new DateTime(2020, 10, 10, 21, 00, 00) });
                _context.SessionVotings.AddRange(ParVotings);
                _context.SaveChanges();
            }
        }

    }
}
