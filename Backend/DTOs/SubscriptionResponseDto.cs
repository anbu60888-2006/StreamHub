namespace OnlineSubscriptionAPI.DTOs
{
    public class SubscriptionResponseDto
    {
        public int SubscriptionId { get; set; }

        public int UserId { get; set; }

        public string UserName { get; set; }

        public string PlanName { get; set; }

        public DateTime StartDate { get; set; }

        public DateTime EndDate { get; set; }

        public string Status { get; set; }
    }
}