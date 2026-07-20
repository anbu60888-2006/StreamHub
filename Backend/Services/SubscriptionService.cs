using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Interfaces;
using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Services
{
    public class SubscriptionService : ISubscriptionService
    {
        private readonly ISubscriptionRepository _subscriptionRepository;
        private readonly IPlanRepository _planRepository;

        public SubscriptionService(
            ISubscriptionRepository subscriptionRepository,
            IPlanRepository planRepository)
        {
            _subscriptionRepository = subscriptionRepository;
            _planRepository = planRepository;
        }


        // =========================
        // SUBSCRIBE
        // =========================

        public SubscriptionResultDto Subscribe(
            CreateSubscriptionDto dto)
        {
            var plan =
                _planRepository.GetPlanById(dto.PlanId);

            if (plan == null)
            {
                return new SubscriptionResultDto
                {
                    Success = false,
                    Message = "Plan Not Found"
                };
            }

            DateTime startDate =
                DateTime.Now;

            DateTime endDate =
                startDate.AddDays(plan.Duration);


            Subscription subscription =
                new Subscription
                {
                    UserId = dto.UserId,

                    PlanId = dto.PlanId,

                    StartDate = startDate,

                    EndDate = endDate,

                    RemainingDays = plan.Duration,

                    Status = "Active",

                    AutoRenew = false,

                    LastRenewalDate = null,

                    NextRenewalDate = endDate
                };


            _subscriptionRepository
                .AddSubscription(subscription);

            _subscriptionRepository.Save();


            return new SubscriptionResultDto
            {
                Success = true,

                Message =
                    "Subscription Added Successfully",

                SubscriptionId =
                    subscription.SubscriptionId,

                Amount =
                    plan.Price
            };
        }


        // =========================
        // GET ALL SUBSCRIPTIONS
        // =========================

        public List<SubscriptionDto>
            GetAllSubscriptions()
        {
            return _subscriptionRepository
                .GetAllSubscriptions()
                .Select(s => new SubscriptionDto
                {
                    SubscriptionId =
                        s.SubscriptionId,

                    UserId =
                        s.UserId,

                    UserName =
                        s.User?.Name ?? "",

                    PlanName =
                        s.Plan?.PlanName ?? "",

                    StartDate =
                        s.StartDate,

                    EndDate =
                        s.EndDate,

                    Status =
                        s.Status
                })
                .ToList();
        }


        // =========================
        // RENEW SUBSCRIPTION
        // =========================

        public RenewSubscriptionResultDto RenewSubscription(
            int subscriptionId)
        {
            var subscription =
                _subscriptionRepository
                .GetAllSubscriptions()
                .FirstOrDefault(
                    x =>
                    x.SubscriptionId
                    == subscriptionId
                );


            if (subscription == null)
            {
                return new RenewSubscriptionResultDto
                {
                    Success = false,

                    Message =
                        "Subscription Not Found"
                };
            }


            var plan =
                _planRepository
                .GetPlanById(
                    subscription.PlanId
                );


            if (plan == null)
            {
                return new RenewSubscriptionResultDto
                {
                    Success = false,

                    Message =
                        "Plan Not Found"
                };
            }


            DateTime now =
                DateTime.Now;


            subscription.StartDate =
                now;


            subscription.EndDate =
                now.AddDays(
                    plan.Duration
                );


            subscription.RemainingDays =
                plan.Duration;


            subscription.LastRenewalDate =
                now;


            subscription.NextRenewalDate =
                subscription.EndDate;


            subscription.Status =
                "Active";


            _subscriptionRepository.Save();


            return new RenewSubscriptionResultDto
            {
                Success = true,

                Message =
                    "Subscription Renewed Successfully",

                SubscriptionId =
                    subscription.SubscriptionId,

                Amount =
                    plan.Price
            };
        }
    }
}