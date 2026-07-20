using OnlineSubscriptionAPI.Data;
using OnlineSubscriptionAPI.Interfaces;
using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Repositories
{
    public class AdminRepository : IAdminRepository
    {
        private readonly ApplicationDbContext _context;

        public AdminRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public Admin? GetAdminByEmail(string email)
        {
            return _context.Admins.FirstOrDefault(x => x.Email == email);
        }

        public Admin? GetAdminById(int id)
        {
            return _context.Admins.FirstOrDefault(x => x.AdminId == id);
        }

        public List<Admin> GetAllAdmins()
        {
            return _context.Admins.ToList();
        }

        public void AddAdmin(Admin admin)
        {
            _context.Admins.Add(admin);
        }

        public void UpdateAdmin(Admin admin)
        {
            _context.Admins.Update(admin);
        }

        public void DeleteAdmin(Admin admin)
        {
            _context.Admins.Remove(admin);
        }

        public void Save()
        {
            _context.SaveChanges();
        }
    }
}