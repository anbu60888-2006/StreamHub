namespace OnlineSubscriptionAPI.Models
{
    public class EmailOtp
    {
        public int Id { get; set; }

        public string Email { get; set; } = string.Empty;

        public string OTP { get; set; } = string.Empty;

        public DateTime ExpiryTime { get; set; }

        public bool IsVerified { get; set; }
    }
}