using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Interfaces;
using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Services
{
    public class PaymentService : IPaymentService
    {
        private readonly IPaymentRepository _repository;

        private readonly ISubscriptionRepository
            _subscriptionRepository;

        private readonly INotificationRepository
            _notificationRepository;


        public PaymentService(
            IPaymentRepository repository,

            ISubscriptionRepository
                subscriptionRepository,

            INotificationRepository
                notificationRepository)
        {
            _repository =
                repository;

            _subscriptionRepository =
                subscriptionRepository;

            _notificationRepository =
                notificationRepository;
        }


        // =========================
        // MAKE PAYMENT
        // =========================

        public string MakePayment(
            CreatePaymentDto dto)
        {
            var subscription =
                _subscriptionRepository
                .GetAllSubscriptions()
                .FirstOrDefault(
                    s =>
                    s.SubscriptionId
                    == dto.SubscriptionId
                );


            if (subscription == null)
            {
                return "Subscription Not Found";
            }


            // =========================
            // PAYMENT SAVE
            // =========================

            var payment =
                new Payment
                {
                    SubscriptionId =
                        subscription.SubscriptionId,

                    Amount =
                        dto.Amount,

                    PaymentMethod =
                        dto.PaymentMethod,

                    PaymentDate =
                        DateTime.Now,

                    Status =
                        "Success",

                    InvoiceNumber =
                        "INV-"
                        + DateTime.Now.Ticks,

                    TransactionId =
                        "TXN-"
                        + Guid.NewGuid()
                            .ToString("N")
                            .Substring(
                                0,
                                10
                            ),

                    IsRenewal =
                        false
                };


            _repository.AddPayment(
                payment
            );

            _repository.Save();


            // =========================
            // NOTIFICATION SAVE
            // =========================

            var notification =
                new Notification
                {
                    UserId =
                        subscription.UserId,

                    Title =
                        "Payment Successful",

                    Message =
                        $"Your payment of ₹{dto.Amount} was successful.",

                    Type =
                        "Payment",

                    IsRead =
                        false,

                    CreatedDate =
                        DateTime.Now
                };


            _notificationRepository
                .AddNotification(
                    notification
                );

            _notificationRepository
                .Save();


            return "Payment Successful";
        }


        // =========================
        // GET ALL PAYMENTS
        // =========================

        public List<PaymentDto>
            GetAllPayments()
        {
            return _repository
                .GetAllPayments()
                .Select(
                    p =>
                    new PaymentDto
                    {
                        PaymentId =
                            p.PaymentId,

                        UserId =
                            p.Subscription
                            .UserId,

                        UserName =
                            p.Subscription
                            .User
                            .Name,

                        PlanName =
                            p.Subscription
                            .Plan
                            .PlanName,

                        Amount =
                            p.Amount,

                        PaymentDate =
                            p.PaymentDate,

                        Status =
                            p.Status
                    }
                )
                .ToList();
        }
    }
}