using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Interfaces;

namespace OnlineSubscriptionAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AdminController : ControllerBase
    {
        private readonly IAdminService _service;

        public AdminController(IAdminService service)
        {
            _service = service;
        }

        // Register Admin
        [HttpPost("register")]
        public IActionResult Register(AdminRegisterDto dto)
        {
            var result = _service.Register(dto);

            if (result == "Admin already exists")
            {
                return BadRequest(new { message = result });
            }

            return Ok(new { message = result });
        }

        // Login Admin
        [HttpPost("login")]
        public IActionResult Login(AdminLoginDto dto)
        {
            var result = _service.Login(dto);

            if (result.Token == null)
            {
                return BadRequest(result);
            }

            return Ok(result);
        }

        // Get All Admins
        [Authorize(Roles = "Admin")]
        [HttpGet]
        public IActionResult GetAllAdmins()
        {
            var admins = _service.GetAllAdmins();
            return Ok(admins);
        }

        // Get Admin By Id
        [Authorize(Roles = "Admin")]
        [HttpGet("{id}")]
        public IActionResult GetAdminById(int id)
        {
            var admin = _service.GetAdminById(id);

            if (admin == null)
            {
                return NotFound(new
                {
                    message = "Admin Not Found"
                });
            }

            return Ok(admin);
        }

        // Update Admin
        [Authorize(Roles = "Admin")]
        [HttpPut("update/{id}")]
        public IActionResult UpdateAdmin(int id, UpdateAdminDto dto)
        {
            var result = _service.UpdateAdmin(id, dto);

            if (result == "Admin Not Found")
            {
                return NotFound(new
                {
                    message = result
                });
            }

            return Ok(new
            {
                message = result
            });
        }

        // Delete Admin
        [Authorize(Roles = "Admin")]
        [HttpDelete("delete/{id}")]
        public IActionResult DeleteAdmin(int id)
        {
            var result = _service.DeleteAdmin(id);

            if (result == "Admin Not Found")
            {
                return NotFound(new
                {
                    message = result
                });
            }

            return Ok(new
            {
                message = result
            });
        }
    }
}