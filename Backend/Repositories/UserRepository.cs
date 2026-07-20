using OnlineSubscriptionAPI.Data;
using OnlineSubscriptionAPI.Interfaces;
using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly ApplicationDbContext _context;

        public UserRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        // Get User By Email
        public User? GetUserByEmail(string email)
        {
            return _context.Users.FirstOrDefault(x => x.Email == email);
        }

        // Login
        public User? Login(string email)
        {
            return _context.Users.FirstOrDefault(x => x.Email == email);
        }

        // Add User
        public void AddUser(User user)
        {
            _context.Users.Add(user);
        }

        // Get User By Id
        public User? GetUserById(int id)
        {
            return _context.Users.FirstOrDefault(x => x.UserId == id);
        }

        // Get All Users
        public List<User> GetAllUsers()
        {
            return _context.Users.ToList();
        }

        // Update User
        public void UpdateUser(User user)
        {
            _context.Users.Update(user);
        }

        // Delete User
        public void DeleteUser(User user)
        {
            _context.Users.Remove(user);
        }

        // Forgot Password
        public string ForgotPassword(string email, string phone, string newPassword)
        {
            var user = _context.Users.FirstOrDefault(x =>
                x.Email == email &&
                x.Phone == phone);

            if (user == null)
            {
                return "Email or Phone Number is Incorrect";
            }

            user.Password = newPassword;

            _context.Users.Update(user);
            _context.SaveChanges();

            return "Password Updated Successfully";
        }

        // Save
        public void Save()
        {
            _context.SaveChanges();
        }
    }
}