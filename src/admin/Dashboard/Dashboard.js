import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaUsers,
    FaUserShield,
    FaBoxOpen,
    FaClipboardList,
    FaCreditCard,
    FaVideo
} from "react-icons/fa";

import AdminSidebar from "../../components/AdminSidebar/AdminSidebar";
import AdminNavbar from "../../components/AdminNavbar/AdminNavbar";

import { getDashboard } from "../../services/dashboardService";

import "./Dashboard.css";


function Dashboard() {

    const navigate = useNavigate();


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

        } catch (error) {

            console.error(
                "Dashboard Error:",
                error
            );

            alert(
                "Unable to load dashboard"
            );
        }
    };


    // =====================================================
    // OPEN ADD VIDEO PAGE
    // =====================================================

    const handleAddVideo = () => {

        navigate("/admin/add-video");

    };


    return (

        <div className="dashboard">

            {/* =================================================
                SIDEBAR
            ================================================= */}

            <AdminSidebar />


            {/* =================================================
                MAIN CONTENT
            ================================================= */}

            <main className="admin-main-content">

                <AdminNavbar />


                <div className="dashboard-content">


                    {/* =================================================
                        HEADER
                    ================================================= */}

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "20px",
                            marginBottom: "10px"
                        }}
                    >

                        <div>

                            <h2>
                                📊 Dashboard Overview
                            </h2>

                            <p>
                                Manage your StreamHub
                                Subscription System
                            </p>

                        </div>


                        {/* =================================================
                            ADD VIDEO BUTTON
                        ================================================= */}

                        <button
                            onClick={handleAddVideo}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",

                                padding: "13px 20px",

                                border: "none",
                                borderRadius: "10px",

                                background:
                                    "linear-gradient(135deg, #2563eb, #7c3aed)",

                                color: "white",

                                fontSize: "15px",
                                fontWeight: "600",

                                cursor: "pointer",

                                boxShadow:
                                    "0 5px 15px rgba(37, 99, 235, 0.3)"
                            }}
                        >

                            <FaVideo />

                            Add Video

                        </button>

                    </div>


                    {/* =================================================
                        DASHBOARD CARDS
                    ================================================= */}

                    <div className="cards">


                        {/* USERS */}

                        <div className="card users">

                            <FaUsers className="card-icon" />

                            <h3>
                                Total Users
                            </h3>

                            <h1>
                                {dashboard.totalUsers}
                            </h1>

                        </div>


                        {/* ADMINS */}

                        <div className="card admins">

                            <FaUserShield
                                className="card-icon"
                            />

                            <h3>
                                Total Admins
                            </h3>

                            <h1>
                                {dashboard.totalAdmins}
                            </h1>

                        </div>


                        {/* PLANS */}

                        <div className="card plans">

                            <FaBoxOpen
                                className="card-icon"
                            />

                            <h3>
                                Total Plans
                            </h3>

                            <h1>
                                {dashboard.totalPlans}
                            </h1>

                        </div>


                        {/* SUBSCRIPTIONS */}

                        <div className="card subs">

                            <FaClipboardList
                                className="card-icon"
                            />

                            <h3>
                                Subscriptions
                            </h3>

                            <h1>
                                {dashboard.totalSubscriptions}
                            </h1>

                        </div>


                        {/* PAYMENTS */}

                        <div className="card payments">

                            <FaCreditCard
                                className="card-icon"
                            />

                            <h3>
                                Payments
                            </h3>

                            <h1>
                                {dashboard.totalPayments}
                            </h1>

                        </div>


                    </div>

                </div>

            </main>

        </div>
    );
}


export default Dashboard;