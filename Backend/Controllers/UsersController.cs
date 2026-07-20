using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Interfaces;

namespace OnlineSubscriptionAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _service;

        public UsersController(IUserService service)
        {
            _service = service;
        }

        // =========================
        // SEND OTP
        // =========================
        [HttpPost("send-otp")]
        public async Task<IActionResult> SendOtp(SendOtpDto dto)
        {
            var result = await _service.SendOtp(dto.Email);

            if (result == "Email already exists")
            {
                return BadRequest(new
                {
                    message = result
                });
            }

            return Ok(new
            {
                message = result
            });
        }


        // =========================
        // VERIFY OTP
        // =========================
        [HttpPost("verify-otp")]
        public IActionResult VerifyOtp(VerifyOtpDto dto)
        {
            var result = _service.VerifyOtp(
                dto.Email,
                dto.OTP
            );

            if (result != "OTP Verified Successfully")
            {
                return BadRequest(new
                {
                    message = result
                });
            }

            return Ok(new
            {
                message = result
            });
        }


        // =========================
        // REGISTER
        // =========================
        [HttpPost("register")]
        public IActionResult Register(RegisterUserDto dto)
        {
            var result = _service.Register(dto);

            if (result == "Email already exists")
            {
                return BadRequest(new
                {
                    message = result
                });
            }

            if (result == "Please verify your email first")
            {
                return BadRequest(new
                {
                    message = result
                });
            }

            return Ok(new
            {
                message = result
            });
        }


        // =========================
        // LOGIN
        // =========================
        [HttpPost("login")]
        public IActionResult Login(LoginUserDto dto)
        {
            var result = _service.Login(dto);

            if (result.Token == null)
            {
                return BadRequest(result);
            }

            return Ok(result);
        }


        // =========================
        // FORGOT PASSWORD
        // =========================
        [HttpPost("forgot-password")]
        public IActionResult ForgotPassword(
            ForgotPasswordDto dto)
        {
            var result = _service.ForgotPassword(
                dto.Email,
                dto.Phone,
                dto.NewPassword
            );

            if (result == "Email or Phone Number is Incorrect")
            {
                return BadRequest(new
                {
                    message = result
                });
            }

            return Ok(new
            {
                message = result
            });
        }


        // =========================
        // GET ALL USERS
        // =========================
        [HttpGet]
        public IActionResult GetAllUsers()
        {
            return Ok(
                _service.GetAllUsers()
            );
        }


        // =========================
        // GET USER BY ID
        // =========================
        [HttpGet("{id}")]
        public IActionResult GetUserById(int id)
        {
            var user = _service.GetUserById(id);

            if (user == null)
            {
                return NotFound(new
                {
                    message = "User Not Found"
                });
            }

            return Ok(user);
        }


        // =========================
        // GET PROFILE
        // =========================
        [Authorize]
        [HttpGet("profile/{id}")]
        public IActionResult GetProfile(int id)
        {
            var user = _service.GetProfile(id);

            if (user == null)
            {
                return NotFound(new
                {
                    message = "User Not Found"
                });
            }

            return Ok(user);
        }


        // =========================
        // UPDATE PROFILE
        // =========================
        [Authorize]
        [HttpPut("profile/{id}")]
        public IActionResult UpdateProfile(
            int id,
            UpdateUserDto dto)
        {
            var result = _service.UpdateProfile(
                id,
                dto
            );

            if (result == "User Not Found")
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
        // =========================
        // CHANGE PASSWORD
        // =========================

        [Authorize]
        [HttpPut("change-password/{id}")]
        public IActionResult ChangePassword(
            int id,
            ChangePasswordDto dto)
        {
            var result =
                _service.ChangePassword(
                    id,
                    dto
                );


            if (result == "User Not Found")
            {
                return NotFound(new
                {
                    message = result
                });
            }


            if (
                result ==
                "Current Password is Incorrect"
            )
            {
                return BadRequest(new
                {
                    message = result
                });
            }


            return Ok(new
            {
                message = result
            });
        }


        // =========================
        // DELETE USER
        // =========================
        [HttpDelete("{id}")]
        public IActionResult DeleteUser(int id)
        {
            var result = _service.DeleteUser(id);

            if (result == "User Not Found")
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