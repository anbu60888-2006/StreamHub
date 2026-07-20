using Microsoft.EntityFrameworkCore;
using OnlineSubscriptionAPI.Data;
using OnlineSubscriptionAPI.Interfaces;
using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Repositories
{
    public class NotificationRepository
        : INotificationRepository
    {
        private readonly ApplicationDbContext _context;

        public NotificationRepository(
            ApplicationDbContext context
        )
        {
            _context = context;
        }


        // =========================
        // ADD NOTIFICATION
        // =========================

        public void AddNotification(
            Notification notification
        )
        {
            _context.Notifications.Add(
                notification
            );
        }


        // =========================
        // GET ALL NOTIFICATIONS
        // =========================

        public List<Notification>
            GetNotifications()
        {
            return _context.Notifications
                .Include(n => n.User)
                .ToList();
        }


        // =========================
        // GET BY ID
        // =========================

        public Notification?
            GetNotificationById(
                int notificationId
            )
        {
            return _context.Notifications
                .FirstOrDefault(
                    n =>
                        n.NotificationId
                        == notificationId
                );
        }


        // =========================
        // SAVE
        // =========================

        public void Save()
        {
            _context.SaveChanges();
        }
    }
}