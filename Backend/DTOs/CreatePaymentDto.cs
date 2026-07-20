namespace OnlineSubscriptionAPI.DTOs
{
    public class CreatePaymentDto
    {
        public int SubscriptionId { get; set; }

        public decimal Amount { get; set; }

        public string PaymentMethod { get; set; } = string.Empty;
    }
}