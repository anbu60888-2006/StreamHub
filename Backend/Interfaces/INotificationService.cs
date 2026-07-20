using OnlineSubscriptionAPI.DTOs;

namespace OnlineSubscriptionAPI.Interfaces
{
    public interface INotificationService
    {
        string SendNotification(CreateNotificationDto dto);

        List<NotificationDto> GetNotifications();

        string MarkAsRead(int notificationId);
    }
}