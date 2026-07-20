using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Interfaces
{
    public interface INotificationRepository
    {
        void AddNotification(Notification notification);

        List<Notification> GetNotifications();

        Notification? GetNotificationById(
            int notificationId
        );

        void Save();
    }
}