using Microsoft.EntityFrameworkCore;
using Votereum.Models;

namespace Votereum.Data
{
    public class VotereumContext : DbContext
    {

        public VotereumContext(DbContextOptions<VotereumContext> options)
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


            //modelBuilder.Entity<Role>()
            //   .HasAlternateKey(r => r.Id);
            //modelBuilder.Entity<Role>()
            //    .HasAlternateKey(r => r.RoleName); // Użyj HasAlternateKey do ustawienia unikalności RoleName
        }

    }
}
