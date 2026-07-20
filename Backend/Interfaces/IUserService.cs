using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Interfaces
{
    public interface IUserService
    {
        Task<string> SendOtp(string email);

        string VerifyOtp(
            string email,
            string otp
        );

        string Register(
            RegisterUserDto dto
        );

        LoginResponseDto Login(
            LoginUserDto dto
        );

        User? GetProfile(
            int id
        );

        List<User> GetAllUsers();

        User? GetUserById(
            int id
        );

        string UpdateProfile(
            int id,
            UpdateUserDto dto
        );

        string DeleteUser(
            int id
        );

        string ForgotPassword(
            string email,
            string phone,
            string newPassword
        );

        // =========================
        // CHANGE PASSWORD
        // =========================

        string ChangePassword(
            int id,
            ChangePasswordDto dto
        );
    }
}