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
builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();

// Add services to the container.
builder.Services.AddDbContext<VotereumContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DBConnection")), ServiceLifetime.Transient);
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IHTTPService, HTTPService>();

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
                new Role("Owner","Owner"),
                new Role("Admin", "Administrator"),
                new Role("Envoy","Pose³"),
                new Role("User","Zwyk³y u¿ytkownik")
            };
            dbContext.Roles.AddRange(roles);

            //dbContext.Roles.Add();
            //dbContext.Roles.Add();
            //dbContext.Roles.Add();
            //dbContext.Roles.Add();

            dbContext.SaveChanges();
        }
        if (!dbContext.Users.Any() && dbContext.Roles.Any())
        {
            List<User> users = new List<User>
            {
                new User("01234567890", "Owner", "Owner", "owner@Votereum.com", "Owner123#", "OWN 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Owner")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Owner").Id: 4, true),
                new User("12345678901", "Admin", "Admin", "admin@Votereum.com", "Admin123#", "ADM 123123", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Admin")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Admin").Id : 4, true),
                new User("23456789012", "Envoy1", "Envoy1", "envoy1@sejmRP.com", "Envoy123#", "ENV 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Envoy")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Envoy").Id : 4),
                //Normal users to test
                new User("59090381676", "£ukasz", "Malinowski", "user1@gmail.com", "Haslo123#", "USR 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Envoy")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "User").Id : 4),
                new User("68110135319", "Marcin", "Kowalski", "user2@gmail.com", "Haslo123#", "USR 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "User") !=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "User").Id : 4),
                new User("69102919843", "Kamila", "Nowak", "user3@gmail.com", "Haslo123#", "USR 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "User") !=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "User").Id : 4),
                new User("04282239262", "Katarzyna", "Duda", "user4@gmail.com", "Haslo123#", "USR 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "User") !=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "User").Id : 4),
                new User("54090516181", "Jan", "Kowalski", "user5@gmail.com", "Haslo123#", "USR 123456",dbContext.Roles.FirstOrDefault(r => r.RoleName == "User") !=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "User").Id : 4),
                new User("85092695152", "£ukasz", "Kowal", "user6@gmail.com", "Haslo123#", "USR 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "User")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "User").Id : 4),
                new User("04210333213", "Kamil", "Marciniak", "user7@gmail.com", "Haslo123#", "USR 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "User")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "User").Id : 4),
            };
            foreach (var user in users)
            {
                user.PasswordHash();
            }
            dbContext.Users.AddRange(users);
            //var newUser = new User("01234567890", "Owner", "Owner", "owner@Votereum.com", "Owner123#", "OWN 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Owner") != null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Owner").Id : 4, true);
            //var newUser1 = new User("12345678901", "Admin", "Admin", "admin@Votereum.com", "Admin123#", "ADM 123123", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Admin") != null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Admin").Id : 4, true);
            //var newUser2 = new User("23456789012", "Envoy1", "Envoy1", "envoy1@sejmRP.com", "Envoy123#", "ENV 456456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Envoy") != null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Envoy").Id : 4);

            //newUser.PasswordHash();
            //newUser1.PasswordHash();
            //newUser2.PasswordHash();

            //dbContext.Add(newUser);
            //dbContext.Add(newUser1);
            //dbContext.Add(newUser2);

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
