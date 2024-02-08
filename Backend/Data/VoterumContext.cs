using Microsoft.EntityFrameworkCore;
using System.Xml;
using Votereum.Models;
using Votereum.Models.Responses;

namespace Votereum.Data
{
    public class VotereumContext : DbContext
    {
        public VotereumContext() { }   

        public VotereumContext(DbContextOptions<VotereumContext> options)
            : base(options)
        {

        }
        public DbSet<User> Users { get; set; }
        public DbSet<Role> Roles { get; set; }
        public DbSet<Voting> Votings { get; set; }
        public DbSet<SessionVoting> SessionVotings { get; set; }
        public DbSet<VotingStatuses> VotingStatuses { get; set; }
        public DbSet<SessionVotingStatuses> SessionVotingStatuses { get; set; }
        public DbSet<VotingTypes> VotingTypes { get; set; }
        public DbSet<VoteUser> UserVotes { get; set; }
        public DbSet<SessionVotingUsersVote> SessionVotingUsersVotes { get; set; }
        public DbSet<SessionsParliament> Sessions { get; set; }
        public DbSet<SessionStatuses> SessionStatuses { get; set; } //change to VotingStatuses
        public DbSet<EnvoysAttendance> EnvoysAttendance { get; set; }
        public DbSet<SessionDates> SessionDates { get; set; }
        public DbSet<SchedulePoint> SchedulePoints { get; set; }
        public DbSet<SQLLogs> SQLLogs { get; set; }
        public DbSet<AppState> AppStates { get; set; }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.EnableSensitiveDataLogging();
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Role>()
                 .HasMany(r => r.Users)
                 .WithOne(u => u.Role)
                 .HasForeignKey(u => u.RoleId)
                 .OnDelete(DeleteBehavior.Restrict);
            modelBuilder.Entity<User>()
                .HasIndex(e => e.Pesel)
                .IsUnique();

            modelBuilder.Entity<VoteUser>()
                .HasOne(sv => sv.User)
                .WithMany(u => u.VoteUsers)
                .HasForeignKey(sv => sv.UserId)
                .OnDelete(DeleteBehavior.NoAction);

            modelBuilder.Entity<VoteUser>()
                .HasKey(vu => new { vu.VotingId, vu.UserId });

            modelBuilder.Entity<SessionVotingUsersVote>()
                .HasOne(sv => sv.User)
                .WithMany(u => u.SessionVotingsVotes)
                .HasForeignKey(sv => sv.UserId)
                .OnDelete(DeleteBehavior.NoAction);

            modelBuilder.Entity<SessionVotingUsersVote>()
                .HasKey(vu => new { vu.VotingId, vu.UserId });

            modelBuilder.Entity<EnvoysAttendance>()
                .HasOne(ea => ea.Envoy)
                .WithMany(u => u.Attendances)
                .HasForeignKey(ea => ea.EnvoyId)
                .OnDelete(DeleteBehavior.NoAction);

            modelBuilder.Entity<EnvoysAttendance>()
                .HasKey(ae => new { ae.EnvoyId, ae.SessionDateId });

        }

    }
}
