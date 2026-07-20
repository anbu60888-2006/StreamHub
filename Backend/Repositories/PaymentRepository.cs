using Microsoft.EntityFrameworkCore;
using OnlineSubscriptionAPI.Data;
using OnlineSubscriptionAPI.Interfaces;
using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Repositories
{
    public class PaymentRepository : IPaymentRepository
    {
        private readonly ApplicationDbContext _context;

        public PaymentRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        // Add Payment
        public void AddPayment(Payment payment)
        {
            _context.Payments.Add(payment);
        }

        // Get All Payments
        public List<Payment> GetAllPayments()
        {
            return _context.Payments
                .Include(p => p.Subscription)
                    .ThenInclude(s => s.User)
                .Include(p => p.Subscription)
                    .ThenInclude(s => s.Plan)
                .ToList();
        }

        // Save Changes
        public void Save()
        {
            _context.SaveChanges();
        }
    }
}