using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Interfaces
{
    public interface IPlanService
    {
        string AddPlan(CreatePlanDto dto);

        List<Plan> GetAllPlans();

        Plan? GetPlanById(int id);

        string UpdatePlan(int id, UpdatePlanDto dto);

        string DeletePlan(int id);
    }
}