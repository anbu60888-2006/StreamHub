public class SubscriptionDto
{
    public int SubscriptionId { get; set; }

    public int UserId { get; set; }

    public string UserName { get; set; } = string.Empty;

    public string PlanName { get; set; } = string.Empty;

    public DateTime StartDate { get; set; }

    public DateTime EndDate { get; set; }

    public string Status { get; set; } = string.Empty;
}