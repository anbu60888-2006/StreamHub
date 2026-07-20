using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Interfaces;
using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Services
{
    public class NotificationService
        : INotificationService
    {
        private readonly INotificationRepository _repository;

        public NotificationService(
            INotificationRepository repository
        )
        {
            _repository = repository;
        }

        // =========================
        // SEND NOTIFICATION
        // =========================

        public string SendNotification(
            CreateNotificationDto dto
        )
        {
            Notification notification =
                new Notification
                {
                    UserId = dto.UserId,

                    Title = dto.Title,

                    Message = dto.Message,

                    Type = dto.Type,

                    IsRead = false,

                    CreatedDate = DateTime.Now
                };

            _repository.AddNotification(
                notification
            );

            _repository.Save();

            return "Notification Sent Successfully";
        }


        // =========================
        // GET NOTIFICATIONS
        // =========================

        public List<NotificationDto>
            GetNotifications()
        {
            return _repository
                .GetNotifications()
                .Select(
                    n =>
                        new NotificationDto
                        {
                            NotificationId =
                                n.NotificationId,

                            UserId =
                                n.UserId,

                            UserName =
                                n.User != null
                                    ? n.User.Name
                                    : "",

                            Message =
                                n.Message,

                            IsRead =
                                n.IsRead,

                            CreatedDate =
                                n.CreatedDate
                        }
                )
                .ToList();
        }


        // =========================
        // MARK AS READ
        // =========================

        public string MarkAsRead(
            int notificationId
        )
        {
            var notification =
                _repository
                .GetNotificationById(
                    notificationId
                );

            if (notification == null)
            {
                return "Notification Not Found";
            }

            notification.IsRead = true;

            _repository.Save();

            return "Notification Marked As Read";
        }
    }
}