namespace OnlineSubscriptionAPI.Models
{
    public class Notification
    {
        public int NotificationId { get; set; }

        public int UserId { get; set; }

        public User? User { get; set; }


        // Notification Title
        public string Title { get; set; } = string.Empty;


        // Notification Message
        public string Message { get; set; } = string.Empty;


        // Notification Type
        // Payment / Subscription / Reminder / Welcome
        public string Type { get; set; } = string.Empty;


        // Notification Read Status
        public bool IsRead { get; set; } = false;


        // Notification Created Date
        public DateTime CreatedDate { get; set; } = DateTime.Now;


        // Optional Reminder Date
        public DateTime? ReminderDate { get; set; }
    }
}