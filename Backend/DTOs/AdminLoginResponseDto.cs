namespace OnlineSubscriptionAPI.DTOs
{
    public class AdminLoginResponseDto
    {
        public string? Token { get; set; }

        public string Message { get; set; } = string.Empty;

        public int AdminId { get; set; }

        public string Name { get; set; } = string.Empty;

        public string Role { get; set; } = string.Empty;
    }
}