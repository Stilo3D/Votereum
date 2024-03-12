using Microsoft.EntityFrameworkCore;
using Serilog;
using Votereum.Data;
using Votereum.Services.Interfaces;

namespace Votereum.Services
{
    public class CheckVotingStatusService : BackgroundService
    {
        private readonly IServiceProvider _serviceProvider;
        private readonly ILogger<CheckVotingStatusService> _logger;
        private VotereumContext _context;

        public CheckVotingStatusService(IServiceProvider serviceProvider, ILogger<CheckVotingStatusService> logger)
        {
            _serviceProvider = serviceProvider;
            _logger = logger;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            try
            {
                while (!stoppingToken.IsCancellationRequested)
                {
                    using (var scope = _serviceProvider.CreateScope())
                    {
                        _context = scope.ServiceProvider.GetRequiredService<VotereumContext>();
                        var state = _context.AppStates.FirstOrDefault(ap => ap.Id == 1);
                        var check = state != null ? state.IsActive : false;
                        if (check)
                        {
                            Log.Information("Sprawdzanie statusów jest uruchomione " + state.IsActive);
                            //VotingsCheck(_context);
                        }
                    }
                    await Task.Delay(TimeSpan.FromHours(1), stoppingToken);
                }
            }
            catch (Exception ex)
            {
                Log.Error("Wystapił wyjątek", ex);
            }
        }
        public static bool VotingsCheck(VotereumContext _context)
        {
            /*
               0 - Głosowanie stworzone; do konfiguracji; nierozpoczęte
               1 - Kandydaci dodani do głosowania; nierozpoczęte
               2 - Aktywne; 
               3 - zakończone
            */
            var votings = _context.Votings.Where(v => v.StatusId < 3).ToList();
            foreach (var v in votings)
            {
                bool changed = false;
                if (v.StartDate > DateTime.Now)
                {
                    v.StatusId = v.StatusId != 1 ? 0 : 1;
                    changed = true;
                }
                else if (v.EndDate < DateTime.Now)
                {
                    v.StatusId = 3;
                    changed = true;
                }
                else
                {
                    v.StatusId = 2;
                    changed = true;
                }
                if (changed)
                    Log.Information($"Zmieniono status na {v.StatusId}");
            }
            _context.SaveChangesAsync();
            return true;
        }

        public string StartMonitoring()
        {
            var message = "";
            using (var scope = _serviceProvider.CreateScope())
            {
                var context = scope.ServiceProvider.GetRequiredService<VotereumContext>();
                var monitor = context.AppStates.FirstOrDefault(app => app.Id == 1);
                if (monitor != null)
                {
                    if (!monitor.IsActive)
                    {
                        monitor.IsActive = true;
                        message = "Rozpoczęto sprawdzanie statusów";
                    }
                    else
                    {
                        message = "Sprawdzanie statusów było włączone";
                    }
                }
                context.SaveChanges();
            }
            Log.Information(message);
            return message;
        }

        public string StopMonitoring()
        {
            var message = "";
            using (var scope = _serviceProvider.CreateScope())
            {
                var context = scope.ServiceProvider.GetRequiredService<VotereumContext>();
                var monitor = context.AppStates.FirstOrDefault(app => app.Id == 1);
                if (monitor != null)
                {
                    if (monitor.IsActive)
                    {
                        monitor.IsActive = false;
                        message = "Zakończono sprawdzanie statusów";
                    }
                    else
                    {
                        message = "Sprawdzanie statusów było wyłączone";
                    }
                }
                context.SaveChanges();
            }
            Log.Information(message);
            return message;
        }
    }
}
