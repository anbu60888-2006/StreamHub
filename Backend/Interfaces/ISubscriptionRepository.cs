using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Interfaces
{
    public interface ISubscriptionRepository
    {
        void AddSubscription(Subscription subscription);

        List<Subscription> GetAllSubscriptions();

        Subscription? GetSubscriptionById(int id);

        void UpdateSubscription(Subscription subscription);

        void Save();
    }
}