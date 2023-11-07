using Microsoft.DotNet.Scaffolding.Shared.ProjectModel;
using Microsoft.Extensions.DependencyInjection;
using Nethereum.Hex.HexTypes;
using Votereum.Models.Responses;
using Votereum.Models;
using Votereum.Services;
using Votereum.Services.Interfaces;
using Xunit.Abstractions;
using Xunit.DependencyInjection;
using Nethereum.Contracts;
using Nethereum.Web3.Accounts;
using Microsoft.Extensions.Configuration;
using Moq;
using Votereum.Data;

namespace VotereumTest
{
    public class Startup
    {
        public IConfigurationRoot Configuration { get; }
        public Startup()
        {
            var builder = new ConfigurationBuilder();
            Configuration = builder.Build();
        }
        protected void ConfigureServices(IServiceCollection services)
        {
            services.AddTransient<IVotingService, VotingService>();
        }
    }
    public class VotingTest
    {
        //public readonly IVotingService _votingService;
        //public VotingTest(VotingService votingService)
        //{
        //    _votingService = votingService;
        //}

        public readonly Mock<IVotingService> _votingService = new();

        [Fact]
        public async Task SimulateVotingForUsers()
        {
            var totalVotes = 0;
            var tasks = new List<Task>();
            int nr = 0,userNr=1;
            int nrTests = 1000;

            for (int i = 0; i < nrTests; i++)
            {
                await Task.Delay(100);
                tasks.Add(Task.Run(async () =>
                {
                    BasicResponse response = new BasicResponse();
                    _votingService.Setup(s => s.Vote(1, userNr, nr)).ReturnsAsync(response);
                    var res = await _votingService.Object.Vote(1, userNr, nr);
                    _votingService.Verify(s => s.Vote(1, userNr, nr), Times.Once);
                    //var res = await _votingService.Vote(1, i + 1, nr);
                    if (res != null)
                    {
                        if (res.errorCode == 0)
                            totalVotes += 1;
                        else
                        {
                            var a = res.errorCode;
                        }
                    }
                    else 
                    {
                        var a = 1; 
                    }
                userNr++;
                }));
                nr = (nr + 1) % 4;
            }

            await Task.WhenAll(tasks);

            Assert.Equal(nrTests, totalVotes);
        }
    }
}
