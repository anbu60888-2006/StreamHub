namespace OnlineSubscriptionAPI.DTOs
{
    public class LoginResponseDto
    {
        public string? Token { get; set; }

        public string? Message { get; set; }

        public int UserId { get; set; }

        public string? Name { get; set; }

        public string Role { get; set; } = "User";
    }
}