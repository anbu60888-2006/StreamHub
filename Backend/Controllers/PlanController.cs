using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Interfaces;

namespace OnlineSubscriptionAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PlanController : ControllerBase
    {
        private readonly IPlanService _service;

        public PlanController(IPlanService service)
        {
            _service = service;
        }

        // Add Plan
        [Authorize(Roles = "Admin")]
        [HttpPost("add")]
        public IActionResult AddPlan(CreatePlanDto dto)
        {
            var result = _service.AddPlan(dto);

            return Ok(new
            {
                message = result
            });
        }

        // Get All Plans
        [HttpGet]
        public IActionResult GetAllPlans()
        {
            var plans = _service.GetAllPlans();

            return Ok(plans);
        }

        // Get Plan By Id
        [HttpGet("{id}")]
        public IActionResult GetPlanById(int id)
        {
            var plan = _service.GetPlanById(id);

            if (plan == null)
            {
                return NotFound(new
                {
                    message = "Plan Not Found"
                });
            }

            return Ok(plan);
        }

        // Update Plan
        [Authorize(Roles = "Admin")]
        [HttpPut("update/{id}")]
        public IActionResult UpdatePlan(int id, UpdatePlanDto dto)
        {
            var result = _service.UpdatePlan(id, dto);

            if (result == "Plan Not Found")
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

        // Delete Plan
        [Authorize(Roles = "Admin")]
        [HttpDelete("delete/{id}")]
        public IActionResult DeletePlan(int id)
        {
            var result = _service.DeletePlan(id);

            if (result == "Plan Not Found")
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