using Microsoft.EntityFrameworkCore;
using Voterum.Models;

namespace Voterum.Data
{
    public class VoterumContext : DbContext
    {

        public VoterumContext(DbContextOptions<VoterumContext> options)
            : base(options)
        {

        }
        public DbSet<User> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {

        }

    }
}
