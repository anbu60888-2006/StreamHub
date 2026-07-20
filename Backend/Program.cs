using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Security.Claims;
using System.Text;
using Microsoft.EntityFrameworkCore;
using OnlineSubscriptionAPI.Data;
using OnlineSubscriptionAPI.Interfaces;
using OnlineSubscriptionAPI.Repositories;
using OnlineSubscriptionAPI.Services;
using Microsoft.OpenApi.Models;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);


// =========================
// ADD CONTROLLERS
// =========================

builder.Services
    .AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler =
            ReferenceHandler.IgnoreCycles;
    });


// =========================
// CORS
// =========================

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
    {
        policy
            .WithOrigins(
                "http://localhost:3001",
                "http://localhost:3000"
            )
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});


// =========================
// DEPENDENCY INJECTION
// =========================

// User
builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddScoped<IUserService, UserService>();


// Admin
builder.Services.AddScoped<IAdminRepository, AdminRepository>();
builder.Services.AddScoped<IAdminService, AdminService>();


// Plan
builder.Services.AddScoped<IPlanRepository, PlanRepository>();
builder.Services.AddScoped<IPlanService, PlanService>();


// Subscription
builder.Services.AddScoped<ISubscriptionRepository, SubscriptionRepository>();
builder.Services.AddScoped<ISubscriptionService, SubscriptionService>();


// Payment
builder.Services.AddScoped<IPaymentRepository, PaymentRepository>();
builder.Services.AddScoped<IPaymentService, PaymentService>();


// Notification
builder.Services.AddScoped<INotificationRepository, NotificationRepository>();
builder.Services.AddScoped<INotificationService, NotificationService>();


// Dashboard
builder.Services.AddScoped<IDashboardService, DashboardService>();


// Email
builder.Services.AddScoped<EmailService>();


// =========================
// SWAGGER
// =========================

builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen(options =>
{
    options.AddSecurityDefinition(
        "Bearer",
        new OpenApiSecurityScheme
        {
            Name = "Authorization",

            Type = SecuritySchemeType.Http,

            Scheme = "bearer",

            BearerFormat = "JWT",

            In = ParameterLocation.Header,

            Description =
                "Enter: Bearer {your token}"
        }
    );


    options.AddSecurityRequirement(
        new OpenApiSecurityRequirement
        {
            {
                new OpenApiSecurityScheme
                {
                    Reference =
                        new OpenApiReference
                        {
                            Type =
                                ReferenceType.SecurityScheme,

                            Id = "Bearer"
                        }
                },

                Array.Empty<string>()
            }
        }
    );
});


// =========================
// MYSQL DATABASE
// =========================

var connectionString =
    builder.Configuration.GetConnectionString(
        "DefaultConnection"
    );


builder.Services.AddDbContext<ApplicationDbContext>(
    options =>
        options.UseMySql(
            connectionString,

            ServerVersion.AutoDetect(
                connectionString
            )
        )
);


// =========================
// JWT AUTHENTICATION
// =========================

builder.Services
    .AddAuthentication(
        JwtBearerDefaults.AuthenticationScheme
    )
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters =
            new TokenValidationParameters
            {
                ValidateIssuer = true,

                ValidateAudience = true,

                ValidateLifetime = true,

                ValidateIssuerSigningKey = true,


                ValidIssuer =
                    builder.Configuration[
                        "Jwt:Issuer"
                    ],


                ValidAudience =
                    builder.Configuration[
                        "Jwt:Audience"
                    ],


                IssuerSigningKey =
                    new SymmetricSecurityKey(
                        Encoding.UTF8.GetBytes(
                            builder.Configuration[
                                "Jwt:Key"
                            ]!
                        )
                    ),


                ClockSkew =
                    TimeSpan.Zero,


                RoleClaimType =
                    ClaimTypes.Role
            };
    });


// =========================
// AUTHORIZATION
// =========================

builder.Services.AddAuthorization();


// =========================
// BUILD APP
// =========================

var app = builder.Build();


// =========================
// SWAGGER
// =========================

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();

    app.UseSwaggerUI();
}


// =========================
// HTTP PIPELINE
// =========================

app.UseHttpsRedirection();


// IMPORTANT: CORS must be before Authentication

app.UseCors("AllowReact");


app.UseAuthentication();

app.UseAuthorization();


// =========================
// CONTROLLERS
// =========================

app.MapControllers();


// =========================
// RUN
// =========================

try
{
    app.Run();
}
catch (Exception ex)
{
    Console.WriteLine("=================================");
    Console.WriteLine("APPLICATION ERROR:");
    Console.WriteLine(ex.ToString());
    Console.WriteLine("=================================");

    Console.ReadLine();
}