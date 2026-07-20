namespace OnlineSubscriptionAPI.DTOs
{
    public class CreateNotificationDto
    {
        public int UserId { get; set; }

        public string Title { get; set; } = string.Empty;

        public string Message { get; set; } = string.Empty;

        public string Type { get; set; } = string.Empty;

        public DateTime? ReminderDate { get; set; }
    }
}