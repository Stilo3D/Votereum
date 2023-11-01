using Votereum.Models;
using Votereum.Data;
using Microsoft.OpenApi.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.SqlServer;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.IdentityModel.Tokens;
using Swashbuckle.AspNetCore.SwaggerUI;
using Swashbuckle.AspNetCore.SwaggerGen;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using System.Collections.Generic;
using System.Text;
using Votereum.Services;
using Votereum.Services.Interfaces;
using NBitcoin.Secp256k1;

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
}); ;
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();

// Add services to the container.
builder.Services.AddDbContext<VotereumContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DBConnection")), ServiceLifetime.Transient);
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IHTTPService, HTTPService>();
builder.Services.AddScoped<IVotingService, VotingService>();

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
            List<VoteTypes> types = new List<VoteTypes>
            {
                new VoteTypes { Name = "Prezydenckie" },
                new VoteTypes { Name = "Sejmowe - większość zwykła" },
                new VoteTypes { Name = "Sejmowe - większość absolutna" }
            };
            dbContext.Roles.AddRange(roles);
            dbContext.VoteTypes.AddRange(types);
            dbContext.SaveChanges();
        }
        if (!dbContext.Users.Any() && !dbContext.Votes.Any() && dbContext.Roles.Any() && dbContext.VoteTypes.Any())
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
            DateTime data = DateTime.Now.Date;
            //List<Vote> votes = new List<Vote>
            //{
            //    new Vote{Id=1, Name="Wybory Prezydenta Rzeczypospolitej Polskiej w 2025 r.",
            //    Description="Kandydaci na Prezydenta Rzeczypospolitej Polskiej", TypeID=1, UserManageID=2, StartDate=data, EndDate=data.AddHours(23).AddMinutes(59).AddSeconds(59)},
            //    new Vote{Id=2 ,Name="Inne Wybory Przydenckie na które user zaglosował", Description="Na potrzby sprawdzenia statusów", TypeID=1, UserManageID=2, StartDate=data, EndDate=data.AddHours(23).AddMinutes(59).AddSeconds(59)},
            //    new Vote{Id=3 ,Name="Inne Wybory Przydenckie w zakonczone", Description="Na potrzeby sprawdzenia statusów", TypeID=1, UserManageID=2, StartDate=new DateTime(2023,10,10,0,0,0), EndDate=new DateTime(2023,10,10,23,59,59)},
            //    new Vote{Id=4 ,Name="Inne Wybory Przydenckie niewystartowane", Description="Na potrzeby sprawdzenia statusów", TypeID=1, UserManageID=2, StartDate=new DateTime(2023,10,20,0,0,0), EndDate=new DateTime(2023,10,20,23,59,59)},
            //    new Vote{Id=5 ,Name="Głosowanie nr 1 Posiedzenie nr 1", Description="Zatwierdzenie wyrzucenia czarnka", TypeID=2, UserManageID=3, StartDate=new DateTime(2023,10,25,15,0,0), EndDate=new DateTime(2023,10,25,15,5,0)},
            //    new Vote{Id=6 ,Name="Głosowanie nr 2 Posiedzenie nr 1", Description="Zatwierdzenie nowego podatku od �ycia w Polsce", TypeID=3, UserManageID=3, StartDate=new DateTime(2023,10,25,15,30,0), EndDate=new DateTime(2023,10,25,15,35,0)}
            //};
            foreach (var user in users)
            {
                user.PasswordHash();
            }
            dbContext.Users.AddRange(users);
            // dbContext.Votes.AddRange(votes);
            //dbContext.VoteUsers.Add(new VoteUser { UserID = 1, VoteID = 2 });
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