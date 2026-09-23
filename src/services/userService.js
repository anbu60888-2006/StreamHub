import api from "./api";

// Admin
export const getAllUsers = () => {
    return api.get("/Users");
};

export const deleteUser = (id) => {
    return api.delete(`/Users/${id}`);
};

// User Profile
export const getProfile = (id) => {
    return api.get(`/Users/profile/${id}`);
};

export const updateProfile = (id, data) => {
    return api.put(`/Users/profile/${id}`, data);
};
export const changePassword = (userId,data) => {

    return api.put(`/Users/change-password/${userId}`,data,
        {
            headers: {Authorization:`Bearer ${localStorage.getItem("token")}`}
        }
    );
};