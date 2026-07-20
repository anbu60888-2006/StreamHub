using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Interfaces;

namespace OnlineSubscriptionAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SubscriptionController : ControllerBase
    {
        private readonly ISubscriptionService _service;

        public SubscriptionController(
            ISubscriptionService service)
        {
            _service = service;
        }


        // =========================
        // CREATE SUBSCRIPTION
        // =========================

        [Authorize]
        [HttpPost("subscribe")]
        public IActionResult Subscribe(
            CreateSubscriptionDto dto)
        {
            var result =
                _service.Subscribe(dto);


            if (!result.Success)
            {
                return BadRequest(result);
            }


            // IMPORTANT
            // Directly return result
            // Do NOT wrap inside message

            return Ok(result);
        }


        // =========================
        // GET ALL SUBSCRIPTIONS
        // =========================

        [Authorize]
        [HttpGet]
        public IActionResult GetAllSubscriptions()
        {
            var subscriptions =
                _service.GetAllSubscriptions();


            return Ok(subscriptions);
        }


        // =========================
        // RENEW SUBSCRIPTION
        // =========================

        [Authorize]
        [HttpPut("renew/{subscriptionId}")]
        public IActionResult RenewSubscription(
            int subscriptionId)
        {
            var result =
                _service.RenewSubscription(
                    subscriptionId
                );


            if (!result.Success)
            {
                return BadRequest(result);
            }


            return Ok(result);
        }
    }
}