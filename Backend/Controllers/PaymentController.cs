using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Interfaces;

namespace OnlineSubscriptionAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PaymentController : ControllerBase
    {
        private readonly IPaymentService _service;

        public PaymentController(IPaymentService service)
        {
            _service = service;
        }

        [Authorize]
        [HttpPost("pay")]
        public IActionResult MakePayment(CreatePaymentDto dto)
        {
            var result = _service.MakePayment(dto);

            return Ok(new
            {
                message = result
            });
        }

        [Authorize]
        [HttpGet]
        public IActionResult GetAllPayments()
        {
            var payments = _service.GetAllPayments();

            return Ok(payments);
        }
    }
}