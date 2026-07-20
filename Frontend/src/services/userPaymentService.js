import api from "./api";

export const makePayment = (data) => {
    return api.post("/Payment/pay", data);
};