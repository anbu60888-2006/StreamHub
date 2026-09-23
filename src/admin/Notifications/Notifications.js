import { useEffect, useState } from "react";

import AdminSidebar from "../../components/AdminSidebar/AdminSidebar";
import AdminNavbar from "../../components/AdminNavbar/AdminNavbar";

import {
    getAllNotifications
} from "../../services/notificationService";

import "./Notifications.css";


function Notifications() {

    const [notifications, setNotifications] = useState([]);

    const [loading, setLoading] = useState(true);


    // =========================
    // LOAD NOTIFICATIONS
    // =========================

    useEffect(() => {

        loadNotifications();

    }, []);


    // =========================
    // GET ALL NOTIFICATIONS
    // =========================

    const loadNotifications = async () => {

        try {

            setLoading(true);


            const response =
                await getAllNotifications();


            console.log(
                "NOTIFICATIONS:",
                response.data
            );


            const notificationData =
                response.data || [];


            // =========================
            // SORT BY ACTUAL ID
            // =========================

            const sortedNotifications =
                [...notificationData].sort(
                    (a, b) =>
                        Number(a.notificationId) -
                        Number(b.notificationId)
                );


            setNotifications(
                sortedNotifications
            );

        }
        catch (error) {

            console.error(
                "Load Notifications Error:",
                error
            );

            alert(
                "Unable to load notifications"
            );

        }
        finally {

            setLoading(false);

        }

    };


    return (

        <div className="dashboard">

            <AdminSidebar />


            <div className="content">

                <AdminNavbar />


                <main className="notifications-page">


                    {/* =========================
                        PAGE HEADER
                    ========================= */}

                    <div className="notifications-header">

                        <div>

                            <h2>
                                🔔 Notifications
                            </h2>

                            <p>
                                Manage all notifications
                            </p>

                        </div>

                    </div>


                    {/* =========================
                        LOADING
                    ========================= */}

                    {loading ? (

                        <div className="notifications-loading">

                            <div className="notifications-spinner"></div>

                            <p>
                                Loading Notifications...
                            </p>

                        </div>

                    ) : (

                        <div className="notifications-table-container">

                            <table className="notifications-table">

                                <thead>

                                    <tr>

                                        <th className="notification-id-column">
                                            ID
                                        </th>

                                        <th className="notification-user-column">
                                            User
                                        </th>

                                        <th className="notification-message-column">
                                            Message
                                        </th>

                                        <th className="notification-date-column">
                                            Date & Time
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {notifications.length > 0 ? (

                                        notifications.map(
                                            (item, index) => (

                                                <tr
                                                    key={
                                                        item.notificationId
                                                    }
                                                >


                                                    {/* DISPLAY SERIAL NUMBER */}

                                                    <td className="notification-id-column">
                                                        {index + 1}
                                                    </td>


                                                    <td className="notification-user-column">
                                                        {item.userName || "-"}
                                                    </td>


                                                    <td className="notification-message-column">

                                                        <div className="notification-message">

                                                            {item.message || "-"}

                                                        </div>

                                                    </td>


                                                    <td className="notification-date-column">

                                                        {item.createdDate
                                                            ? new Date(
                                                                item.createdDate
                                                            ).toLocaleString(
                                                                "en-IN"
                                                            )
                                                            : "-"
                                                        }

                                                    </td>

                                                </tr>

                                            )
                                        )

                                    ) : (

                                        <tr>

                                            <td
                                                colSpan="4"
                                                className="no-data"
                                            >
                                                No Notifications Available
                                            </td>

                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </main>

            </div>

        </div>

    );

}


export default Notifications;