import { useEffect, useState } from "react";
import {
    FaUsers,
    FaUserShield,
    FaBoxOpen,
    FaClipboardList,
    FaCreditCard
} from "react-icons/fa";

import AdminSidebar from "../../components/AdminSidebar/AdminSidebar";
import AdminNavbar from "../../components/AdminNavbar/AdminNavbar";
import { getDashboard } from "../../services/dashboardService";
import "./Dashboard.css";

function Dashboard() {

    const [dashboard, setDashboard] = useState({
        totalUsers: 0,
        totalAdmins: 0,
        totalPlans: 0,
        totalSubscriptions: 0,
        totalPayments: 0
    });

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {

        try {

            const response = await getDashboard();
            setDashboard(response.data);

        }
        catch {

            alert("Unable to load dashboard");

        }

    };

    return (

        <div className="dashboard">

            <AdminSidebar />

            <div className="content">

                <AdminNavbar />

                <div className="dashboard-content">

                    <h2>📊 Dashboard Overview</h2>

                    <p>Manage your StreamHub Subscription System</p>

                    <div className="cards">

                        <div className="card users">
                            <FaUsers className="card-icon" />
                            <h3>Total Users</h3>
                            <h1>{dashboard.totalUsers}</h1>
                        </div>

                        <div className="card admins">
                            <FaUserShield className="card-icon" />
                            <h3>Total Admins</h3>
                            <h1>{dashboard.totalAdmins}</h1>
                        </div>

                        <div className="card plans">
                            <FaBoxOpen className="card-icon" />
                            <h3>Total Plans</h3>
                            <h1>{dashboard.totalPlans}</h1>
                        </div>

                        <div className="card subs">
                            <FaClipboardList className="card-icon" />
                            <h3>Subscriptions</h3>
                            <h1>{dashboard.totalSubscriptions}</h1>
                        </div>

                        <div className="card payments">
                            <FaCreditCard className="card-icon" />
                            <h3>Payments</h3>
                            <h1>{dashboard.totalPayments}</h1>
                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;