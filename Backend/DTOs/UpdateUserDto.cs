namespace OnlineSubscriptionAPI.DTOs
{
    public class UpdateUserDto
    {
        // Basic Details
        public string Name { get; set; } = string.Empty;

        public string Phone { get; set; } = string.Empty;

        // Personal Details
        public DateTime DateOfBirth { get; set; }

        public string Gender { get; set; } = string.Empty;

        // Address
        public string Address { get; set; } = string.Empty;

        public string City { get; set; } = string.Empty;

        public string State { get; set; } = string.Empty;

        public string Country { get; set; } = string.Empty;

        public string Pincode { get; set; } = string.Empty;

        // Company Details
        public string EmployeeId { get; set; } = string.Empty;

        public string Department { get; set; } = string.Empty;

        public string Designation { get; set; } = string.Empty;

        // Profile Photo
        public string? ProfilePhoto { get; set; }
    }
}