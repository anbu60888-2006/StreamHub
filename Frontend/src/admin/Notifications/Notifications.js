import { useEffect, useState } from "react";
import AdminSidebar from "../../components/AdminSidebar/AdminSidebar";
import AdminNavbar from "../../components/AdminNavbar/AdminNavbar";
import { getAllNotifications } from "../../services/notificationService";
import "./Notifications.css";

function Notifications() {

    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {

        try {

            const response = await getAllNotifications();

            console.log(response.data);

            setNotifications(response.data);

        }
        catch (error) {

            console.error(error);

            alert("Unable to load notifications");

        }

    };

    return (

        <div className="dashboard">

            <AdminSidebar />

            <div className="content">

                <AdminNavbar />

                <div className="notifications-page">

                    <div className="notifications-header">

                        <div>

                            <h2>🔔 Notifications</h2>

                            <p>Manage all notifications</p>

                        </div>

                    </div>

                    <table className="notifications-table">

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>User</th>
                                <th>Message</th>
                                <th>Date & Time</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                notifications.length > 0 ?

                                    notifications.map((item) => (

                                        <tr key={item.notificationId}>

                                            <td>{item.notificationId}</td>

                                            <td>{item.userName}</td>

                                            <td>{item.message}</td>

                                            <td>
                                                {item.createdDate
                                                    ? new Date(item.createdDate).toLocaleString()
                                                    : "-"}
                                            </td>

                                        </tr>

                                    ))

                                    :

                                    <tr>

                                        <td
                                            colSpan="4"
                                            className="no-data"
                                        >
                                            No Notifications Available
                                        </td>

                                    </tr>

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Notifications;