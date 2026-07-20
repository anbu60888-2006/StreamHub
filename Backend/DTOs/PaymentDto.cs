namespace OnlineSubscriptionAPI.DTOs
{
    public class PaymentDto
    {
        public int PaymentId { get; set; }

        public int UserId { get; set; }

        public string UserName { get; set; } = string.Empty;

        public string PlanName { get; set; } = string.Empty;

        public decimal Amount { get; set; }

        public DateTime PaymentDate { get; set; }

        public string Status { get; set; } = string.Empty;
    }
}