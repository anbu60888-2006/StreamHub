using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Interfaces;

namespace OnlineSubscriptionAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NotificationController
        : ControllerBase
    {
        private readonly INotificationService _service;


        public NotificationController(
            INotificationService service
        )
        {
            _service = service;
        }


        // =========================
        // SEND NOTIFICATION
        // =========================

        [Authorize]
        [HttpPost("send")]
        public IActionResult SendNotification(
            CreateNotificationDto dto
        )
        {
            var result =
                _service.SendNotification(
                    dto
                );

            return Ok(
                new
                {
                    message = result
                }
            );
        }


        // =========================
        // GET NOTIFICATIONS
        // =========================

        [Authorize]
        [HttpGet]
        public IActionResult GetNotifications()
        {
            var result =
                _service.GetNotifications();

            return Ok(result);
        }


        // =========================
        // MARK AS READ
        // =========================

        [Authorize]
        [HttpPut("read/{notificationId}")]
        public IActionResult MarkAsRead(
            int notificationId
        )
        {
            var result =
                _service.MarkAsRead(
                    notificationId
                );

            if (
                result
                ==
                "Notification Not Found"
            )
            {
                return NotFound(
                    new
                    {
                        message = result
                    }
                );
            }

            return Ok(
                new
                {
                    message = result
                }
            );
        }
    }
}