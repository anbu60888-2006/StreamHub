using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Interfaces
{
    public interface IAdminRepository
    {
        Admin? GetAdminByEmail(string email);

        Admin? GetAdminById(int id);

        List<Admin> GetAllAdmins();

        void AddAdmin(Admin admin);

        void UpdateAdmin(Admin admin);

        void DeleteAdmin(Admin admin);

        void Save();
    }
}