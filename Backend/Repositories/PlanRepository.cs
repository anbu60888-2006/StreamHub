using OnlineSubscriptionAPI.Data;
using OnlineSubscriptionAPI.Interfaces;
using OnlineSubscriptionAPI.Models;

namespace OnlineSubscriptionAPI.Repositories
{
    public class PlanRepository : IPlanRepository
    {
        private readonly ApplicationDbContext _context;

        public PlanRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public void AddPlan(Plan plan)
        {
            _context.Plans.Add(plan);
        }

        public List<Plan> GetAllPlans()
        {
            return _context.Plans.ToList();
        }

        public Plan? GetPlanById(int id)
        {
            return _context.Plans.FirstOrDefault(x => x.PlanId == id);
        }

        public void UpdatePlan(Plan plan)
        {
            _context.Plans.Update(plan);
        }

        public void DeletePlan(Plan plan)
        {
            _context.Plans.Remove(plan);
        }

        public void Save()
        {
            _context.SaveChanges();
        }
    }
}