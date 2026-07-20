namespace OnlineSubscriptionAPI.DTOs
{
    public class DashboardDto
    {
        public int TotalUsers { get; set; }

        public int TotalAdmins { get; set; }

        public int TotalPlans { get; set; }

        public int TotalSubscriptions { get; set; }

        public int TotalPayments { get; set; }
    }
}