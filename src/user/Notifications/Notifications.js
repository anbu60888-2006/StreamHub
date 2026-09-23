import { useEffect, useState } from "react";

import UserSidebar
    from "../../components/UserSidebar/UserSidebar";

import UserNavbar
    from "../../components/UserNavbar/UserNavbar";

import {
    getAllNotifications,
    markNotificationAsRead
} from "../../services/notificationService";

import "./Notifications.css";


function Notifications() {

    const [
        notifications,
        setNotifications
    ] = useState([]);


    useEffect(() => {

        loadNotifications();

    }, []);


    // =========================
    // LOAD NOTIFICATIONS
    // =========================

    const loadNotifications =
        async () => {

            try {

                const response =
                    await getAllNotifications();


                const userId =
                    Number(
                        localStorage.getItem(
                            "userId"
                        )
                    );


                const myNotifications =
                    response.data.filter(
                        notification =>
                            notification.userId
                            === userId
                    );


                setNotifications(
                    myNotifications
                );

            }
            catch (error) {

                console.log(
                    "Notification Error:",
                    error
                );


                alert(
                    "Unable to load notifications"
                );

            }

        };


    // =========================
    // MARK AS READ
    // =========================

    const handleNotificationClick =
        async (
            notification
        ) => {

            if (
                notification.isRead
            ) {

                return;

            }


            try {

                await markNotificationAsRead(
                    notification.notificationId
                );


                setNotifications(
                    previousNotifications =>
                        previousNotifications.map(
                            item =>
                                item.notificationId
                                ===
                                notification.notificationId

                                    ? {
                                        ...item,
                                        isRead: true
                                    }

                                    : item
                        )
                );

            }
            catch (error) {

                console.log(
                    "Mark As Read Error:",
                    error
                );

            }

        };


    return (

        <div className="dashboard">


            <UserSidebar />


            <div className="content">


                <UserNavbar />


                <div
                    className=
                    "notifications-page"
                >


                    <h2>
                        🔔 My Notifications
                    </h2>


                    <table
                        className=
                        "notifications-table"
                    >


                        <thead>

                            <tr>

                                <th>
                                    ID
                                </th>

                                <th>
                                    Message
                                </th>

                                <th>
                                    Date
                                </th>

                                <th>
                                    Status
                                </th>

                            </tr>

                        </thead>


                        <tbody>


                            {

                                notifications.length
                                > 0

                                    ?

                                    notifications.map(
                                        notification => (

                                            <tr

                                                key={
                                                    notification
                                                    .notificationId
                                                }

                                                onClick={
                                                    () =>
                                                        handleNotificationClick(
                                                            notification
                                                        )
                                                }

                                                className={
                                                    notification
                                                    .isRead

                                                        ? "notification-read"

                                                        : "notification-unread"
                                                }

                                            >


                                                <td>
                                                    {
                                                        notification
                                                        .notificationId
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        notification
                                                        .message
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        notification
                                                        .createdDate
                                                        .substring(
                                                            0,
                                                            10
                                                        )
                                                    }
                                                </td>


                                                <td>

                                                    {
                                                        notification
                                                        .isRead

                                                            ? "Read"

                                                            : "Unread"
                                                    }

                                                </td>


                                            </tr>

                                        )

                                    )

                                    :

                                    (

                                        <tr>

                                            <td
                                                colSpan="4"
                                            >

                                                No Notifications Found

                                            </td>

                                        </tr>

                                    )

                            }


                        </tbody>


                    </table>


                </div>


            </div>


        </div>

    );

}


export default Notifications;