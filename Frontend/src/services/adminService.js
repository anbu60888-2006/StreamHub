import api from "./api";

// Get All Admins
export const getAllAdmins = () => {
    return api.get("/Admin");
};

// Add Admin
export const addAdmin = (data) => {
    return api.post("/Admin/register", data);
};

// Update Admin
export const updateAdmin = (id, data) => {
    return api.put(`/Admin/update/${id}`, data);
};

// Delete Admin
export const deleteAdmin = (id) => {
    return api.delete(`/Admin/delete/${id}`);
};