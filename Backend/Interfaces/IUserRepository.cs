using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Interfaces
{
    public interface IUserRepository
    {
        User? GetUserByEmail(string email);

        User? Login(string email);

        void AddUser(User user);

        User? GetUserById(int id);

        List<User> GetAllUsers();

        void UpdateUser(User user);

        void DeleteUser(User user);

        string ForgotPassword(string email, string phone, string newPassword);

        void Save();
    }
}