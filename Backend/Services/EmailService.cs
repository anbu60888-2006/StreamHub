using MailKit.Net.Smtp;
using MimeKit;

namespace OnlineSubscriptionAPI.Services
{
    public class EmailService
    {
        private readonly IConfiguration _configuration;

        public EmailService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public async Task SendOtpEmail(string toEmail, string otp)
        {
            var email = new MimeMessage();

            email.From.Add(
                MailboxAddress.Parse(
                    _configuration["EmailSettings:Email"]!
                )
            );

            email.To.Add(
                MailboxAddress.Parse(toEmail)
            );

            email.Subject = "StreamHub Email Verification OTP";

            email.Body = new TextPart("html")
            {
                Text = $@"
                    <h2>Welcome to StreamHub</h2>

                    <p>Your OTP is:</p>

                    <h1>{otp}</h1>

                    <p>This OTP is valid for 5 minutes.</p>

                    <br/>

                    <b>Do not share this OTP with anyone.</b>
                "
            };

            using var smtp = new SmtpClient();

            await smtp.ConnectAsync(
                _configuration["EmailSettings:SmtpServer"]!,
                int.Parse(
                    _configuration["EmailSettings:Port"]!
                ),
                MailKit.Security.SecureSocketOptions.StartTls
            );

            await smtp.AuthenticateAsync(
                _configuration["EmailSettings:Email"]!,
                _configuration["EmailSettings:Password"]!
            );

            await smtp.SendAsync(email);

            await smtp.DisconnectAsync(true);
        }
    }
}