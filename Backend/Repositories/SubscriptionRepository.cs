using Microsoft.EntityFrameworkCore;
using OnlineSubscriptionAPI.Data;
using OnlineSubscriptionAPI.Interfaces;
using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Repositories
{
    public class SubscriptionRepository : ISubscriptionRepository
    {
        private readonly ApplicationDbContext _context;

        public SubscriptionRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public void AddSubscription(Subscription subscription)
        {
            _context.Subscriptions.Add(subscription);
        }

        public List<Subscription> GetAllSubscriptions()
        {
            return _context.Subscriptions
                .Include(s => s.User)
                .Include(s => s.Plan)
                .ToList();
        }

        public Subscription? GetSubscriptionById(int id)
        {
            return _context.Subscriptions
                .Include(s => s.Plan)
                .FirstOrDefault(s => s.SubscriptionId == id);
        }

        public void UpdateSubscription(Subscription subscription)
        {
            _context.Subscriptions.Update(subscription);
        }

        public void Save()
        {
            _context.SaveChanges();
        }
    }
}