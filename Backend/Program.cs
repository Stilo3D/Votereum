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

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options =>
{
    options.AddPolicy("MyCorsPolicy", builder =>
    {
        builder.WithOrigins("https://localhost:3000")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});
// Add services to the container.
builder.Services.AddControllers().AddJsonOptions(options =>
{
    options.JsonSerializerOptions.IgnoreNullValues = true;
});
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();

// Add services to the container.
builder.Services.AddDbContext<VotereumContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DBConnection")), ServiceLifetime.Transient);
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IHTTPService, HTTPService>();
builder.Services.AddScoped<IVotingService, VotingService>();
builder.Services.AddScoped<ISessionService, SessionService>();
builder.Services.AddScoped<IErrorService, ErrorService>();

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
                new VotingTypes { Name = "Sejmowe - większość zwykła" },
                new VotingTypes { Name = "Sejmowe - większość absolutna" }
            };
            List<VotingStatuses> votingStatuses = new List<VotingStatuses>
            {
                new VotingStatuses {Id=0, Name= "Nierozpoczęte"},
                new VotingStatuses {Id=1, Name= "Aktywne"},
                new VotingStatuses {Id=2, Name= "Zakończone"},
            };
            List<SessionStatuses> sesssionsStatuses = new List<SessionStatuses>
            {
                new SessionStatuses {Id=0, Name= "Nierozpoczęte"},
                new SessionStatuses {Id=1, Name= "Sprawdzanie obecności"},
                new SessionStatuses {Id=2, Name= "Otwarte"},
                new SessionStatuses {Id=3, Name= "Zamknięte"},
            };
            dbContext.Roles.AddRange(roles);
            dbContext.VotingTypes.AddRange(types);
            dbContext.VotingStatuses.AddRange(votingStatuses);
            dbContext.SessionStatuses.AddRange(sesssionsStatuses);
            dbContext.SaveChanges();
        }
        if (!dbContext.Users.Any() && !dbContext.Votings.Any() && dbContext.Roles.Any() && dbContext.VotingTypes.Any())
        {
            List<User> users = new List<User>
            {
                new User("01234567890", "Przemysław", "Kuczynski", "admin1@Votereum.com", "Admin123#", "ADM 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Admin")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Admin").Id: 4, true),
                new User("01234567891", "Rafał", "Kurzyna", "admin2@Votereum.com", "Admin123#", "ADM 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Admin")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Admin").Id: 4, true),
                new User("12345678901", "Przemysław", "Kuczyński", "manage1@Votereum.com", "Manage123#", "MAN 123123", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Manager")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Manager").Id : 4, true),
                new User("12345678902", "Rafał", "Kurzyna", "manage2@Votereum.com", "Manage123#", "MAN 123123", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Manager")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Manager").Id : 4, true),
                new User("23456789012", "Przemysław", "Kuczyński", "envoy1@sejmRP.com", "Envoy123#", "ENV 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Envoy")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Envoy").Id : 4,true),
                new User("23456789013", "Rafał", "Kurzyna", "envoy2@sejmRP.com", "Envoy123#", "ENV 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Envoy")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Envoy").Id : 4,true),
                new User("59090381675", "Poseł", "Wioseł", "user61@gmail.com", "Haslo123#", "USR 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Envoy")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Envoy").Id : 4,true),
                //Normal users to test
                new User("59090381676", "Łukasz", "Malinowski", "user1@gmail.com", "Haslo123#", "USR 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Envoy")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "User").Id : 4,true),
                new User("68110135319", "Marcin", "Kowalski", "user2@gmail.com", "Haslo123#", "USR 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "User") !=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "User").Id : 4,true),
                new User("69102919843", "Kamila", "Nowak", "user3@gmail.com", "Haslo123#", "USR 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "User") !=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "User").Id : 4),
                new User("04282239262", "Katarzyna", "Duda", "user4@gmail.com", "Haslo123#", "USR 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "User") !=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "User").Id : 4),
                new User("54090516181", "Jan", "Kowalski", "user5@gmail.com", "Haslo123#", "USR 123456",dbContext.Roles.FirstOrDefault(r => r.RoleName == "User") !=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "User").Id : 4),
                new User("85092695152", "Łukasz", "Kowal", "user6@gmail.com", "Haslo123#", "USR 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "User")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "User").Id : 4),
                new User("04210333213", "Kamil", "Marciniak", "user7@gmail.com", "Haslo123#", "USR 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "User")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "User").Id : 4),
            };
            //users.AddRange(Generator.GenerateEnvoys());
            foreach (var user in users)
            {
                user.PasswordHash();
            }
            dbContext.Users.AddRange(users);
            dbContext.SaveChanges();
            DateTime data = DateTime.Now.Date;
            List<Voting> votes = new List<Voting>
            {
                new Voting{Id=2 ,Name="Wybory Prezydenta Rzeczypospolitej Polskiej w 2020 r.", Description="Kandydaci na Prezydenta Rzeczypospolitej Polskiej", TypeId=1, ManagerID=2, StartDate=new DateTime(2020,10,10,7,0,0), EndDate=new DateTime(2020,10,10,21,00,00)},
                new Voting{Id=3 ,Name="Wybory Prezydenta Rzeczypospolitej Polskiej w 2015 r.", Description="Kandydaci na Prezydenta Rzeczypospolitej Polskiej", TypeId=1, ManagerID=2, StartDate=new DateTime(2015,10,10,7,0,0), EndDate=new DateTime(2015,10,10,21,00,00)},
                new Voting{Id=4 ,Name="Wybory Prezydenta Rzeczypospolitej Polskiej w 2010 r.", Description="Kandydaci na Prezydenta Rzeczypospolitej Polskiej", TypeId=1, ManagerID=2, StartDate=new DateTime(2010,10,20,7,0,0), EndDate=new DateTime(2010,10,20,21,00,00)},
            };
            List<ParliamentVoting> ParVotings = new List<ParliamentVoting>
            {
                new ParliamentVoting{Id = 5,Name="Wybór Marszałka Sejmu RP", Description="Głosowanie za wyborem Marszałka Sejmu RP", TypeId=2, SessionId=1, Order=1},
                new ParliamentVoting{Id = 6,Name="Wybór Marcina Kowalskiego na Wicemarszałka Sejmu RP", Description="Głosowanie za wyborem Marcina Kowalskiego na Wicemarszałka Sejmu RP", TypeId=3, SessionId=1, Order=3},
                new ParliamentVoting{Id = 7,Name="Wybór Kamili Nowak na Wicemarszałka Sejmu RP", Description="Głosowanie za wyborem Kamili Nowak na Wicemarszałka Sejmu RP", TypeId=3, SessionId=1, Order=2}
            };
            List<SessionsParliament> sessions = new List<SessionsParliament>
            {
                new SessionsParliament{ Name="1. Posiedzenie Sejmu X Kadencji", Description="Zaplanowane 3 głosowania", DateTime=new DateTime(2023,11,13,15,0,0), StatusId=0, ManagerId=2},
                new SessionsParliament{ Name="2. Posiedzenie Sejmu X Kadencji", Description="Zaplanowane 3 głosowania", DateTime=new DateTime(2023,11,27,15,0,0), StatusId=0, ManagerId=2},
                new SessionsParliament{ Name="3. Posiedzenie Sejmu X Kadencji", Description="Zaplanowane 4 głosowania", DateTime=new DateTime(2023,12,11,15,0,0), StatusId=0, ManagerId=2},
                new SessionsParliament{ Name="4. Posiedzenie Sejmu X Kadencji", Description="Zaplanowane 8 głosowań", DateTime=new DateTime(2024,1,15,15,0,0), StatusId=0, ManagerId=2},
            };
            dbContext.Users.AddRange(Generator.GenerateEnvoys());
            dbContext.Sessions.AddRange(sessions);
            dbContext.SaveChanges();
            dbContext.Votings.AddRange(votes);
            dbContext.ParlamentVotings.AddRange(ParVotings);
            dbContext.SaveChanges();
        }
    }
    catch (Exception ex)
    {
        throw;
    }
}


// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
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

app.MapControllers();

app.Run();

//0xB86814B2Dbd7eDc73236841EA0CDD3E6A6De1d77 - new contract address