using OnlineSubscriptionAPI.DTOs;
using OnlineSubscriptionAPI.Interfaces;
using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Services
{
    public class PlanService : IPlanService
    {
        private readonly IPlanRepository _repository;

        public PlanService(IPlanRepository repository)
        {
            _repository = repository;
        }

        // Add Plan
        public string AddPlan(CreatePlanDto dto)
        {
            Plan plan = new Plan
            {
                PlanName = dto.PlanName,
                Price = dto.Price,
                Duration = dto.Duration,
                Features = dto.Features
            };

            _repository.AddPlan(plan);
            _repository.Save();

            return "Plan Added Successfully";
        }

        // Get All Plans
        public List<Plan> GetAllPlans()
        {
            return _repository.GetAllPlans();
        }

        // Get Plan By Id
        public Plan? GetPlanById(int id)
        {
            return _repository.GetPlanById(id);
        }

        // Update Plan
        public string UpdatePlan(int id, UpdatePlanDto dto)
        {
            var plan = _repository.GetPlanById(id);

            if (plan == null)
            {
                return "Plan Not Found";
            }

            plan.PlanName = dto.PlanName;
            plan.Price = dto.Price;
            plan.Duration = dto.Duration;
            plan.Features = dto.Features;

            _repository.UpdatePlan(plan);
            _repository.Save();

            return "Plan Updated Successfully";
        }

        // Delete Plan
        public string DeletePlan(int id)
        {
            var plan = _repository.GetPlanById(id);

            if (plan == null)
            {
                return "Plan Not Found";
            }

            _repository.DeletePlan(plan);
            _repository.Save();

            return "Plan Deleted Successfully";
        }
    }
}