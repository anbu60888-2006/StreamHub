using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OnlineSubscriptionAPI.Interfaces;

namespace OnlineSubscriptionAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DashboardController : ControllerBase
    {
        private readonly IDashboardService _service;

        public DashboardController(IDashboardService service)
        {
            _service = service;
        }

        [Authorize(Roles = "Admin")]
        [HttpGet]
        public IActionResult GetDashboard()
        {
            var result = _service.GetDashboard();

            return Ok(result);
        }
    }
}