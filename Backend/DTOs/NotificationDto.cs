namespace OnlineSubscriptionAPI.DTOs
{
    public class NotificationDto
    {
        public int NotificationId { get; set; }

        public int UserId { get; set; }

        public string UserName { get; set; } = string.Empty;

        public string Title { get; set; } = string.Empty;

        public string Message { get; set; } = string.Empty;

        public string Type { get; set; } = string.Empty;

        public bool IsRead { get; set; }

        public DateTime CreatedDate { get; set; }

        public DateTime? ReminderDate { get; set; }
    }
}