import api from "./api";


// =========================
// GET ALL NOTIFICATIONS
// =========================

export const getAllNotifications = () => {

    return api.get(
        "/Notification"
    );

};


// =========================
// SEND NOTIFICATION
// =========================

export const sendNotification = (
    data
) => {

    return api.post(
        "/Notification/send",
        data
    );

};


// =========================
// MARK NOTIFICATION AS READ
// =========================

export const markNotificationAsRead = (
    notificationId
) => {

    return api.put(
        `/Notification/read/${notificationId}`
    );

};