using BCrypt.Net;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Interfaces;
using OnlineSubscriptionAPI.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace OnlineSubscriptionAPI.Services
{
    public class AdminService : IAdminService
    {
        private readonly IAdminRepository _repository;
        private readonly IConfiguration _configuration;

        public AdminService(IAdminRepository repository,
                            IConfiguration configuration)
        {
            _repository = repository;
            _configuration = configuration;
        }

        // Register Admin
        public string Register(AdminRegisterDto dto)
        {
            var existing = _repository.GetAdminByEmail(dto.Email);

            if (existing != null)
                return "Admin already exists";

            var admin = new Admin
            {
                Name = dto.Name,
                Email = dto.Email,
                Password = BCrypt.Net.BCrypt.HashPassword(dto.Password)
            };

            _repository.AddAdmin(admin);
            _repository.Save();

            return "Admin Registered Successfully";
        }

        // Login Admin
        public AdminLoginResponseDto Login(AdminLoginDto dto)
        {
            var admin = _repository.GetAdminByEmail(dto.Email);

            if (admin == null)
            {
                return new AdminLoginResponseDto
                {
                    Message = "Invalid Email"
                };
            }

            bool valid = BCrypt.Net.BCrypt.Verify(dto.Password, admin.Password);

            if (!valid)
            {
                return new AdminLoginResponseDto
                {
                    Message = "Invalid Password"
                };
            }

            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, admin.AdminId.ToString()),
                new Claim(ClaimTypes.Name, admin.Name),
                new Claim(ClaimTypes.Email, admin.Email),
                new Claim(ClaimTypes.Role, "Admin")
            };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]!));

            var creds = new SigningCredentials(
                key,
                SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                audience: _configuration["Jwt:Audience"],
                claims: claims,
                expires: DateTime.Now.AddHours(2),
                signingCredentials: creds);

            return new AdminLoginResponseDto
            {
                Token = new JwtSecurityTokenHandler().WriteToken(token),
                Message = "Admin Login Successful",
                AdminId = admin.AdminId,
                Name = admin.Name,
                Role = "Admin"
            };
        }

        // Get All Admins
        public List<AdminDto> GetAllAdmins()
        {
            return _repository.GetAllAdmins()
                .Select(a => new AdminDto
                {
                    AdminId = a.AdminId,
                    Name = a.Name,
                    Email = a.Email
                })
                .ToList();
        }

        // Get Admin By Id
        public AdminDto? GetAdminById(int id)
        {
            var admin = _repository.GetAdminById(id);

            if (admin == null)
                return null;

            return new AdminDto
            {
                AdminId = admin.AdminId,
                Name = admin.Name,
                Email = admin.Email
            };
        }

        // Update Admin
        public string UpdateAdmin(int id, UpdateAdminDto dto)
        {
            var admin = _repository.GetAdminById(id);

            if (admin == null)
                return "Admin Not Found";

            admin.Name = dto.Name;
            admin.Email = dto.Email;

            _repository.UpdateAdmin(admin);
            _repository.Save();

            return "Admin Updated Successfully";
        }

        // Delete Admin
        public string DeleteAdmin(int id)
        {
            var admin = _repository.GetAdminById(id);

            if (admin == null)
                return "Admin Not Found";

            _repository.DeleteAdmin(admin);
            _repository.Save();

            return "Admin Deleted Successfully";
        }
    }
}