using OnlineSubscriptionAPI.Data;
using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Interfaces;

namespace OnlineSubscriptionAPI.Services
{
    public class DashboardService : IDashboardService
    {
        private readonly ApplicationDbContext _context;

        public DashboardService(ApplicationDbContext context)
        {
            _context = context;
        }

        public DashboardDto GetDashboard()
        {
            return new DashboardDto
            {
                TotalUsers = _context.Users.Count(),
                TotalAdmins = _context.Admins.Count(),
                TotalPlans = _context.Plans.Count(),
                TotalSubscriptions = _context.Subscriptions.Count(),
                TotalPayments = _context.Payments.Count()
            };
        }
    }
}