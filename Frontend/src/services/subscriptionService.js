import api from "./api";

export const subscribePlan = (data) => {
    return api.post(
        "/Subscription/subscribe",
        data
    );
};

export const getAllSubscriptions = () => {
    return api.get(
        "/Subscription"
    );
};

export const renewSubscription = (id) => {
    return api.put(
        `/Subscription/renew/${id}`
    );
};