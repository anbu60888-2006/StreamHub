import api from "./api";

export const subscribePlan = (data) => {
    return api.post("/Subscription/subscribe", data);
};