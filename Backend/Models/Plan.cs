namespace OnlineSubscriptionAPI.Models
{
    public class Plan
    {
        public int PlanId { get; set; }

        public string PlanName { get; set; } = string.Empty;

        public decimal Price { get; set; }

        public int Duration { get; set; }

        public string? Features { get; set; }

        public ICollection<Subscription>? Subscriptions { get; set; }
    }
}