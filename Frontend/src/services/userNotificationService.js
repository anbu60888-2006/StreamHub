import api from "./api";

export const sendNotification = (data) => {
    return api.post("/Notification/send", data);
};