using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Interfaces
{
    public interface IPaymentRepository
    {
        void AddPayment(Payment payment);

        List<Payment> GetAllPayments();

        void Save();
    }
}