import api from "./api";

export const userLogin = (data) => {
    return api.post("/Users/login", data);
};

export const userRegister = (data) => {
    return api.post("/Users/register", data);
};

export const adminLogin = (data) => {
    return api.post("/Admin/login", data);
};

export const forgotPassword = (data) => {
    return api.post("/Users/forgot-password", data);
};