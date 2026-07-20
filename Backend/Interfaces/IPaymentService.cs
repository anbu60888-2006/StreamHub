using OnlineSubscriptionAPI.DTOs;

namespace OnlineSubscriptionAPI.Interfaces
{
    public interface IPaymentService
    {
        string MakePayment(CreatePaymentDto dto);

        List<PaymentDto> GetAllPayments();
    }
}