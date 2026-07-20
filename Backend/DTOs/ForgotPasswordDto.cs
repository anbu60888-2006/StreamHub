namespace OnlineSubscriptionAPI.DTOs
{
    public class ForgotPasswordDto
    {
        public string Email { get; set; }

        public string Phone { get; set; }

        public string NewPassword { get; set; }
    }
}