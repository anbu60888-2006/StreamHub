namespace OnlineSubscriptionAPI.Models
{
    public class Payment
    {
        public int PaymentId { get; set; }

        public int SubscriptionId { get; set; }

        public Subscription? Subscription { get; set; }

        public decimal Amount { get; set; }

        public string PaymentMethod { get; set; } = string.Empty;

        public DateTime PaymentDate { get; set; }

        public string Status { get; set; } = string.Empty;

        public string InvoiceNumber { get; set; } = string.Empty;

        public string TransactionId { get; set; } = string.Empty;

        public bool IsRenewal { get; set; }
    }
}