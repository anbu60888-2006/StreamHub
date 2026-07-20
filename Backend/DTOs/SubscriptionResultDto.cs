namespace OnlineSubscriptionAPI.DTOs
{
    public class SubscriptionResultDto
    {
        public bool Success { get; set; }

        public string Message { get; set; }
            = string.Empty;

        public int SubscriptionId { get; set; }

        public decimal Amount { get; set; }
    }
}