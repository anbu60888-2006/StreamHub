using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Interfaces
{
    public interface IPlanRepository
    {
        void AddPlan(Plan plan);

        List<Plan> GetAllPlans();

        Plan? GetPlanById(int id);

        void UpdatePlan(Plan plan);

        void DeletePlan(Plan plan);

        void Save();
    }
}