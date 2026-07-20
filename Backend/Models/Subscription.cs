namespace OnlineSubscriptionAPI.Models
{
    public class Subscription
    {
        public int SubscriptionId { get; set; }

        public int UserId { get; set; }
        public User? User { get; set; }

        public int PlanId { get; set; }
        public Plan? Plan { get; set; }

        // Subscription Dates
        public DateTime StartDate { get; set; }

        public DateTime EndDate { get; set; }

        // Active / Expired / Cancelled
        public string Status { get; set; } = "Active";

        // Number of days remaining
        public int RemainingDays { get; set; }

        // User wants automatic renewal?
        public bool AutoRenew { get; set; } = false;

        // Last renewal date
        public DateTime? LastRenewalDate { get; set; }

        // Next renewal date
        public DateTime? NextRenewalDate { get; set; }

        // Navigation
        public ICollection<Payment>? Payments { get; set; }
    }
}