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
        public DbSet<Role> Roles { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Role>()
                 .HasMany(r => r.Users)
                 .WithOne(u => u.Role)
                 .HasForeignKey(u => u.RoleId)
                 .OnDelete(DeleteBehavior.Restrict);


            modelBuilder.Entity<Role>()
                .HasAlternateKey(r => r.RoleName); // Użyj HasAlternateKey do ustawienia unikalności RoleName
        }

    }
}
