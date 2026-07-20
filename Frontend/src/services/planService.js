import api from "./api";

// Get All Plans
export const getAllPlans = () => {
    return api.get("/Plan");
};

// Get Plan By Id
export const getPlanById = (id) => {
    return api.get(`/Plan/${id}`);
};

// Add Plan
export const addPlan = (data) => {
    return api.post("/Plan/add", data);
};

// Update Plan
export const updatePlan = (id, data) => {
    return api.put(`/Plan/update/${id}`, data);
};

// Delete Plan
export const deletePlan = (id) => {
    return api.delete(`/Plan/delete/${id}`);
};