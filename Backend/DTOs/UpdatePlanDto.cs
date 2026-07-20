namespace OnlineSubscriptionAPI.DTOs
{
    public class UpdatePlanDto
    {
        public string PlanName { get; set; } = string.Empty;

        public decimal Price { get; set; }

        public int Duration { get; set; }

        public string? Features { get; set; }
    }
}