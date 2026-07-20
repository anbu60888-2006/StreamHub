namespace OnlineSubscriptionAPI.Helpers
{
    public static class OtpGenerator
    {
        public static string GenerateOTP()
        {
            Random random = new Random();

            return random.Next(100000, 999999).ToString();
        }
    }
}