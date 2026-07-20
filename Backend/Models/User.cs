namespace OnlineSubscriptionAPI.Models
{
    public class User
    {
        public int UserId { get; set; }

        // Basic Details
        public string Name { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string Password { get; set; } = string.Empty;

        public string Phone { get; set; } = string.Empty;

        // Personal Details
        public DateTime DateOfBirth { get; set; }

        public int Age { get; set; }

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

        // Profile
        public string? ProfilePhoto { get; set; }

        // Status
        public bool IsEmailVerified { get; set; } = false;

        public bool IsActive { get; set; } = true;

        // Role
        public string Role { get; set; } = "User";

        // Created Date
        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}