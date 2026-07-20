using OnlineSubscriptionAPI.DTOs;

namespace OnlineSubscriptionAPI.Interfaces
{
    public interface ISubscriptionService
    {
        // Subscribe
        SubscriptionResultDto Subscribe(
            CreateSubscriptionDto dto
        );


        // Get All Subscriptions
        List<SubscriptionDto> GetAllSubscriptions();


        // Renew Subscription
        RenewSubscriptionResultDto RenewSubscription(
            int subscriptionId
        );
    }
}