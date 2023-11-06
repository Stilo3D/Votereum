using NuGet.ContentModel;
using Votereum.Services.Interfaces;
using Xunit;
using static System.Collections.Specialized.BitVector32;

namespace Votereum.Tests
{
    public class VotingTest
    {
        public readonly IVotingService _votingService;
        public VotingTest(IVotingService votingService)
        {
            _votingService = votingService;
        }

        [Fact]
        public async Task SimulateConcurrentVotingFor1000Users()
        {

            var totalVotes = 0;
            var tasks = new List<Task>();
            int nr = 0;

            for (int i = 0; i < 1000; i++)
            {
                tasks.Add(Task.Run(async() =>
                {
                    var res = await _votingService.Vote(1, i, nr);
                    if (res.errorCode == 0)
                        totalVotes += 1;
                }));
                nr = (nr + 1) % 4;
            }

            await Task.WhenAll(tasks);

            Assert.Equal(1000, totalVotes);
        }
    }
}
