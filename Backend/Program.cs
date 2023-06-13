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
using System.Collections.Generic;
using System.Text;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options =>
{
    options.AddPolicy("MyCorsPolicy", builder =>
    {
        builder.WithOrigins("http://localhost:3000")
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

builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo { Title = "Votereum", Version = "v0.1" });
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
            dbContext.Roles.Add(new Role("Owner"));
            dbContext.Roles.Add(new Role("Admin"));
            dbContext.Roles.Add(new Role("Envoy"));
            dbContext.Roles.Add(new Role("User"));

            dbContext.SaveChanges();
        }
        if (!dbContext.Users.Any() && dbContext.Roles.Any())
        {
            var newUser = new User("012345678901", "Owner", "Owner", "owner@Votereum.com", "Owner123#", "OWN 123456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Owner")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Owner").Id: 4, true);
            var newUser1 = new User("123456789012", "Admin", "Admin", "admin@Votereum.com", "Admin123#", "ADM 123123", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Admin")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Admin").Id : 4, true);
            var newUser2 = new User("234567890123", "Envoy1", "Envoy1", "envoy1@sejmRP.com", "Envoy123#", "ENV 456456", dbContext.Roles.FirstOrDefault(r => r.RoleName == "Envoy")!=null ? dbContext.Roles.FirstOrDefault(r => r.RoleName == "Envoy").Id : 4);

            newUser.PasswordHash();
            newUser1.PasswordHash();
            newUser2.PasswordHash();

            dbContext.Add(newUser);
            dbContext.Add(newUser1);
            dbContext.Add(newUser2);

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

app.UseAuthorization();

app.MapControllers();

app.Run();
