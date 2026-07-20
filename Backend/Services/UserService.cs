using BCrypt.Net;
using Microsoft.IdentityModel.Tokens;
using OnlineSubscriptionAPI.Data;
using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Interfaces;
using OnlineSubscriptionAPI.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace OnlineSubscriptionAPI.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _repository;
        private readonly IConfiguration _configuration;
        private readonly EmailService _emailService;
        private readonly ApplicationDbContext _context;

        public UserService(
            IUserRepository repository,
            IConfiguration configuration,
            EmailService emailService,
            ApplicationDbContext context)
        {
            _repository = repository;
            _configuration = configuration;
            _emailService = emailService;
            _context = context;
        }

        // =========================
        // SEND OTP
        // =========================
        public async Task<string> SendOtp(string email)
        {
            var existingUser = _repository.GetUserByEmail(email);

            if (existingUser != null)
            {
                return "Email already exists";
            }

            string otp = new Random()
                .Next(100000, 999999)
                .ToString();

            var oldOtp = _context.EmailOtps
                .FirstOrDefault(x => x.Email == email);

            if (oldOtp != null)
            {
                _context.EmailOtps.Remove(oldOtp);
            }

            var emailOtp = new EmailOtp
            {
                Email = email,
                OTP = otp,
                ExpiryTime = DateTime.Now.AddMinutes(5),
                IsVerified = false
            };

            _context.EmailOtps.Add(emailOtp);
            _context.SaveChanges();

            _emailService.SendOtpEmail(email, otp);

            return "OTP Sent Successfully";
        }

        // =========================
        // VERIFY OTP
        // =========================
        public string VerifyOtp(string email, string otp)
        {
            var emailOtp = _context.EmailOtps
                .Where(x => x.Email == email)
                .OrderByDescending(x => x.Id)
                .FirstOrDefault();

            if (emailOtp == null)
            {
                return "Invalid OTP";
            }

            if (emailOtp.OTP != otp)
            {
                return "Invalid OTP";
            }

            if (DateTime.Now > emailOtp.ExpiryTime)
            {
                return "OTP Expired";
            }

            emailOtp.IsVerified = true;

            _context.EmailOtps.Update(emailOtp);
            _context.SaveChanges();

            return "OTP Verified Successfully";
        }

        // =========================
        // REGISTER
        // =========================
        public string Register(RegisterUserDto dto)
        {
            var existingUser = _repository.GetUserByEmail(dto.Email);

            if (existingUser != null)
            {
                return "Email already exists";
            }

            var verifiedOtp = _context.EmailOtps
                .FirstOrDefault(x =>
                    x.Email == dto.Email &&
                    x.IsVerified == true);

            if (verifiedOtp == null)
            {
                return "Please verify your email first";
            }

            User user = new User
            {
                Name = dto.Name,
                Email = dto.Email,

                Password = BCrypt.Net.BCrypt.HashPassword(
                    dto.Password
                ),

                Phone = dto.Phone,

                DateOfBirth = dto.DateOfBirth,
                Age = dto.Age,
                Gender = dto.Gender,

                Address = dto.Address,
                City = dto.City,
                State = dto.State,
                Country = dto.Country,
                Pincode = dto.Pincode,

                EmployeeId = dto.EmployeeId,
                Department = dto.Department,
                Designation = dto.Designation,

                ProfilePhoto = dto.ProfilePhoto,

                IsEmailVerified = true,
                IsActive = true,
                Role = "User",

                CreatedAt = DateTime.Now
            };

            _repository.AddUser(user);
            _repository.Save();

            return "User Registered Successfully";
        }

        // =========================
        // LOGIN
        // =========================
        public LoginResponseDto Login(LoginUserDto dto)
        {
            var user = _repository.Login(dto.Email);

            if (user == null)
            {
                return new LoginResponseDto
                {
                    Message = "Invalid Email"
                };
            }

            if (!user.IsActive)
            {
                return new LoginResponseDto
                {
                    Message = "Account is Disabled"
                };
            }

            bool passwordValid =
                BCrypt.Net.BCrypt.Verify(
                    dto.Password,
                    user.Password
                );

            if (!passwordValid)
            {
                return new LoginResponseDto
                {
                    Message = "Invalid Password"
                };
            }

            var claims = new[]
            {
                new Claim(
                    ClaimTypes.NameIdentifier,
                    user.UserId.ToString()
                ),

                new Claim(
                    ClaimTypes.Name,
                    user.Name
                ),

                new Claim(
                    ClaimTypes.Email,
                    user.Email
                ),

                new Claim(
                    ClaimTypes.Role,
                    user.Role
                )
            };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(
                    _configuration["Jwt:Key"]!
                )
            );

            var credentials = new SigningCredentials(
                key,
                SecurityAlgorithms.HmacSha256
            );

            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                audience: _configuration["Jwt:Audience"],
                claims: claims,
                expires: DateTime.Now.AddHours(2),
                signingCredentials: credentials
            );

            return new LoginResponseDto
            {
                Token =
                    new JwtSecurityTokenHandler()
                    .WriteToken(token),

                Message = "Login Successful",

                UserId = user.UserId,

                Name = user.Name,

                Role = user.Role
            };
        }

        // =========================
        // FORGOT PASSWORD
        // =========================
        public string ForgotPassword(
            string email,
            string phone,
            string newPassword)
        {
            string hashedPassword =
                BCrypt.Net.BCrypt.HashPassword(
                    newPassword
                );

            return _repository.ForgotPassword(
                email,
                phone,
                hashedPassword
            );
        }
        // =========================
        // CHANGE PASSWORD
        // =========================

        public string ChangePassword(
            int id,
            ChangePasswordDto dto)
        {
            var user =
                _repository.GetUserById(id);


            if (user == null)
            {
                return "User Not Found";
            }


            bool currentPasswordValid =
                BCrypt.Net.BCrypt.Verify(
                    dto.CurrentPassword,
                    user.Password
                );


            if (!currentPasswordValid)
            {
                return "Current Password is Incorrect";
            }


            user.Password =
                BCrypt.Net.BCrypt.HashPassword(
                    dto.NewPassword
                );


            _repository.UpdateUser(user);

            _repository.Save();


            return "Password Changed Successfully";
        }

        // =========================
        // GET PROFILE
        // =========================
        public User? GetProfile(int id)
        {
            return _repository.GetUserById(id);
        }

        // =========================
        // GET ALL USERS
        // =========================
        public List<User> GetAllUsers()
        {
            return _repository.GetAllUsers();
        }

        // =========================
        // GET USER BY ID
        // =========================
        public User? GetUserById(int id)
        {
            return _repository.GetUserById(id);
        }

        // =========================
        // UPDATE PROFILE
        // =========================
        public string UpdateProfile(
            int id,
            UpdateUserDto dto)
        {
            var user = _repository.GetUserById(id);

            if (user == null)
            {
                return "User Not Found";
            }

            user.Name = dto.Name;
            user.Phone = dto.Phone;

            user.DateOfBirth = dto.DateOfBirth;
            user.Gender = dto.Gender;

            user.Address = dto.Address;
            user.City = dto.City;
            user.State = dto.State;
            user.Country = dto.Country;
            user.Pincode = dto.Pincode;

            user.EmployeeId = dto.EmployeeId;
            user.Department = dto.Department;
            user.Designation = dto.Designation;

            user.ProfilePhoto = dto.ProfilePhoto;

            _repository.UpdateUser(user);
            _repository.Save();

            return "Profile Updated Successfully";
        }

        // =========================
        // DELETE USER
        // =========================
        public string DeleteUser(int id)
        {
            var user = _repository.GetUserById(id);

            if (user == null)
            {
                return "User Not Found";
            }

            _repository.DeleteUser(user);
            _repository.Save();

            return "User Deleted Successfully";
        }
    }
}