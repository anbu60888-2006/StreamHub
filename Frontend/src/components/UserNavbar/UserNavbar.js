import { useEffect, useState } from "react";
import { getAllNotifications } from "../../services/notificationService";
import "./UserNavbar.css";

function UserNavbar() {

    const [unreadCount, setUnreadCount] = useState(0);

    const name = localStorage.getItem("name");

    const today = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });


    useEffect(() => {

        loadUnreadNotifications();

        const interval = setInterval(() => {

            loadUnreadNotifications();

        }, 5000);


        return () => clearInterval(interval);

    }, []);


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
                        notification.userId === userId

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


    return (

        <div className="topbar">

            <div>

                <h2>
                    👋 Welcome, {name}
                </h2>

                <p>
                    {today}
                </p>

            </div>


            <div className="notification-icon">

                🔔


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