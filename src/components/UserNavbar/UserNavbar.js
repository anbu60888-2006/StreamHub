import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getAllNotifications } from "../../services/notificationService";

import "./UserNavbar.css";

function UserNavbar() {

    const navigate = useNavigate();

    const [unreadCount, setUnreadCount] = useState(0);

    const name = localStorage.getItem("name");

    const today = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });


    // =====================================================
    // LOAD UNREAD NOTIFICATIONS
    // =====================================================

    useEffect(() => {

        loadUnreadNotifications();

        const interval = setInterval(() => {

            loadUnreadNotifications();

        }, 5000);

        return () => clearInterval(interval);

    }, []);


    // =====================================================
    // GET NOTIFICATIONS
    // =====================================================

    const loadUnreadNotifications = async () => {

        try {

            const response =
                await getAllNotifications();


            const userId =
                Number(
                    localStorage.getItem("userId")
                );


            const myNotifications =
                response.data.filter(

                    notification =>
                        Number(notification.userId) === userId

                );


            const unreadNotifications =
                myNotifications.filter(

                    notification =>
                        notification.isRead === false

                );


            setUnreadCount(
                unreadNotifications.length
            );

        }
        catch (error) {

            console.error(
                "Notification Error:",
                error
            );

        }

    };


    // =====================================================
    // OPEN NOTIFICATION PAGE
    // =====================================================

    const handleNotificationClick = () => {

        navigate("/user/notifications");

    };


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="topbar">

            {/* =========================
                WELCOME
            ========================= */}

            <div>

                <h2>
                    👋 Welcome, {name}
                </h2>

                <p>
                    {today}
                </p>

            </div>


            {/* =========================
                NOTIFICATION
            ========================= */}

            <div
                className="notification-icon"
                onClick={handleNotificationClick}
                title="Notifications"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {

                    if (e.key === "Enter" || e.key === " ") {

                        handleNotificationClick();

                    }

                }}
            >

                🔔


                {/* UNREAD BADGE */}

                {
                    unreadCount > 0 && (

                        <span className="notification-badge">

                            {unreadCount}

                        </span>

                    )
                }

            </div>

        </div>

    );

}

export default UserNavbar;