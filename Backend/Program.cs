using Votereum.Models;
using Votereum.Data;
using Microsoft.OpenApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using System.Text;
using Votereum.Services;
using Votereum.Services.Interfaces;
using Votereum.Models.Responses;
using Serilog.Sinks.MSSqlServer;
using Serilog;
using Serilog.Events;
using Serilog.Sinks.MSSqlServer.Sinks.MSSqlServer.Options;
using static Serilog.Sinks.MSSqlServer.ColumnOptions;
using Serilog.Context;
using System.Security.Claims;
using System.Data;
using System.Collections.ObjectModel;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options =>
{
    options.AddPolicy("MyCorsPolicy", builder =>
    {
        builder.AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});
 builder.Services.AddControllers().AddJsonOptions(options =>
{
    options.JsonSerializerOptions.IgnoreNullValues = true;
});
 builder.Services.AddEndpointsApiExplorer();

 builder.Services.AddDbContext<VotereumContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DBConnection")), ServiceLifetime.Transient);

 
builder.Services.AddLogging(loggingBuilder =>
{
    loggingBuilder.AddSerilog();
});


builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IHTTPService, HTTPService>();
builder.Services.AddScoped<IVotingService, VotingService>();
builder.Services.AddScoped<ISessionService, SessionService>();
builder.Services.AddScoped<IErrorService, ErrorService>();
builder.Services.AddScoped<CheckVotingStatusService>();
builder.Services.AddHostedService<CheckVotingStatusService>();

builder.Services.AddAuthentication(options =>
    {
        options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
        options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
    })
    .AddJwtBearer(options =>
    {
        var secretKey = Encoding.ASCII.GetBytes(builder.Configuration["JWT:SecretKey"]);
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["JWT:Issuer"],
            ValidAudience = builder.Configuration["JWT:Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(secretKey),
        };
    });

builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo { Title = "Votereum", Version = "v0.1" });
    c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Description = "JWT Authorization header using the Bearer scheme",
        Name = "Authorization",
        In = ParameterLocation.Header,
        Type = SecuritySchemeType.ApiKey,
        Scheme = "Bearer"
    });

    c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Name = "Bearer",
                In = ParameterLocation.Header,
                Reference = new OpenApiReference
                {
                    Id = "Bearer",
                    Type = ReferenceType.SecurityScheme
                }
            },
            new List<string>()
        }
    });
    c.EnableAnnotations();
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;

    try
    {
        var dbContext = services.GetRequiredService<VotereumContext>();
        dbContext.Database.EnsureCreated();
        if (!dbContext.Roles.Any())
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
                new VotingTypes { Name = "Większość absolutna" },
                new VotingTypes { Name = "Głosowanie na listę" }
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
            dbContext.AppStates.Add(new AppState { Name = "Sprawdzanie statusu wyborów", ModuleId = 1, IsActive = false });
            dbContext.Roles.AddRange(roles);
            dbContext.VotingTypes.AddRange(types);
            dbContext.VotingStatuses.AddRange(votingStatuses);
            dbContext.SessionVotingStatuses.AddRange(sessionVotingStatuses);
            dbContext.SessionStatuses.AddRange(sesssionsStatuses);
            dbContext.SaveChanges();
        }
        if (!dbContext.Users.Any() && !dbContext.Votings.Any() && dbContext.Roles.Any() && dbContext.VotingTypes.Any())
        {
            List<User> users = new List<User>
            {
                new User("01234567890", "Przemysław", "Kuczyński", "Admin123#", "ADM 123456", 1,null, true),
                new User("01234567891", "Rafał", "Kurzyna", "Admin123#", "ADM 123456", 1,null, true),
                new User("12345678901", "Przemysław", "Kuczyński", "Manage123#", "MAN 123123", 2,"Marszałek Sejmu RP", true, true),
                new User("12345678902", "Rafał", "Kurzyna", "Manage123#", "MAN 123123", 2,"Przewodniczący Państwowej Komisji Wyborczej", true),
                new User("23456789012", "Przemysław", "Kuczyński", "Envoy123#", "ENV 123456", 3,null, true, true),
                new User("23456789013", "Rafał", "Kurzyna", "Envoy123#", "ENV 123456", 3,null, true, true),
                new User("59090381675", "Poseł", "Wioseł", "Haslo123#", "USR 123456", 4,null, true),
                 new User("59090381676", "Łukasz", "Malinowski", "Haslo123#", "ENV 123456", 3,null, true,true),
                new User("68110135319", "Marcin", "Kowalski", "Haslo123#", "ENV 123456", 3,null, true, true),
                new User("69102919843", "Kamila", "Nowak",  "Haslo123#", "ENV 123456", 3, null, true, true),
                new User("04282239262", "Katarzyna", "Duda", "Haslo123#", "USR 123456", 4, null,true),
                new User("54090516181", "Jan", "Kowalski", "Haslo123#", "USR 123456",4, null),
                new User("85092695152", "Łukasz", "Kowal", "Haslo123#", "USR 123456", 4, null),
                new User("04210333213", "Kamil", "Marciniak", "Haslo123#", "USR 123456", 4, null),
            };
             foreach (var user in users)
            {
                user.PasswordHash();
            }
            dbContext.Users.AddRange(users);
            dbContext.SaveChanges();
            
            int count = dbContext.Users.Where(e => e.IsEnvoy == true & (e.RoleId == 2 || e.RoleId == 3)).Count();
            dbContext.Users.AddRange(Generator.GenerateEnvoys(460 - count));
            
            dbContext.SaveChanges();
        }
    }
    catch (Exception ex)
    {
        throw;
    }
}

var columnOptions = new ColumnOptions
{
    AdditionalColumns = new Collection<SqlColumn>
    {
        new SqlColumn("UserId",SqlDbType.Int),
    }
};

 Log.Logger = new LoggerConfiguration()
    .WriteTo.MSSqlServer(
        connectionString: builder.Configuration.GetConnectionString("DBConnection"),
        sinkOptions: new SinkOptions { TableName = "Logs", AutoCreateSqlTable = true }
                , null, null, LogEventLevel.Information, null, columnOptions: columnOptions, null, null)
    .MinimumLevel.Override("Microsoft", LogEventLevel.Error)
    .CreateLogger();
 

 if (app.Environment.IsDevelopment() || app.Environment.IsProduction())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Votereum v1");
    });
}
app.UseCors("MyCorsPolicy");

app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();
app.Use(async (httpContext, next) =>
{
    var userId = httpContext.User.Identity.IsAuthenticated ? httpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value : null;

    LogContext.PushProperty("UserId", userId);

    await next.Invoke();
});

app.MapControllers();

app.Run();

 