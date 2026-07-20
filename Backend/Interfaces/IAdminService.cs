using OnlineSubscriptionAPI.DTOs;

namespace OnlineSubscriptionAPI.Interfaces
{
    public interface IAdminService
    {
        string Register(AdminRegisterDto dto);

        AdminLoginResponseDto Login(AdminLoginDto dto);

        List<AdminDto> GetAllAdmins();

        AdminDto? GetAdminById(int id);

        string UpdateAdmin(int id, UpdateAdminDto dto);

        string DeleteAdmin(int id);
    }
}