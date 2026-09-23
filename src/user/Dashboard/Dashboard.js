import { useEffect, useState } from "react";

import UserSidebar from "../../components/UserSidebar/UserSidebar";
import UserNavbar from "../../components/UserNavbar/UserNavbar";

import { getAllSubscriptions } from "../../services/subscriptionService";
import { getAllPayments } from "../../services/paymentService";

import "./Dashboard.css";

function Dashboard() {

    const [subscriptions, setSubscriptions] = useState([]);
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {

        try {

            const userId = Number(
                localStorage.getItem("userId")
            );

            // =========================
            // SUBSCRIPTIONS
            // =========================

            const subscriptionResponse =
                await getAllSubscriptions();

            const mySubscriptions =
                subscriptionResponse.data.filter(
                    (subscription) =>
                        Number(subscription.userId) === userId
                );

            setSubscriptions(mySubscriptions);


            // =========================
            // PAYMENTS
            // =========================

            const paymentResponse =
                await getAllPayments();

            const myPayments =
                paymentResponse.data.filter(
                    (payment) =>
                        Number(payment.userId) === userId
                );

            setPayments(myPayments);

        }
        catch (error) {

            console.error(
                "Dashboard Error:",
                error
            );

        }
        finally {

            setLoading(false);

        }
    };


    // =========================
    // CALCULATIONS
    // =========================

    const activeSubscriptions =
        subscriptions.filter(
            (subscription) =>
                subscription.status === "Active"
        );


    const totalPaid =
        payments.reduce(
            (total, payment) =>
                total + Number(payment.amount || 0),
            0
        );


    const currentPlan =
        activeSubscriptions.length > 0
            ? activeSubscriptions[0].planName
            : "No Active Plan";


    return (

        <div className="dashboard">

            {/* =========================
                USER SIDEBAR
            ========================= */}

            <UserSidebar />


            <div className="content">

                {/* =========================
                    NAVBAR
                ========================= */}

                <UserNavbar />


                {/* =========================
                    DASHBOARD CONTENT
                ========================= */}

                <div className="dashboard-content">

                    <h2>
                        Welcome to User Dashboard 👋
                    </h2>


                    <div className="dashboard-cards">


                        {/* =========================
                            TOTAL SUBSCRIPTIONS
                        ========================= */}

                        <div className="dashboard-card">

                            <h3>
                                📅 My Subscriptions
                            </h3>

                            <h1>
                                {loading
                                    ? "..."
                                    : subscriptions.length
                                }
                            </h1>

                            <p>
                                Total subscriptions
                            </p>

                        </div>


                        {/* =========================
                            TOTAL PAYMENTS
                        ========================= */}

                        <div className="dashboard-card">

                            <h3>
                                💳 My Payments
                            </h3>

                            <h1>
                                {loading
                                    ? "..."
                                    : payments.length
                                }
                            </h1>

                            <p>
                                Successful payments
                            </p>

                        </div>


                        {/* =========================
                            ACTIVE PLANS
                        ========================= */}

                        <div className="dashboard-card">

                            <h3>
                                ✅ Active Plans
                            </h3>

                            <h1>
                                {loading
                                    ? "..."
                                    : activeSubscriptions.length
                                }
                            </h1>

                            <p>
                                Currently active
                            </p>

                        </div>


                        {/* =========================
                            TOTAL PAID
                        ========================= */}

                        <div className="dashboard-card">

                            <h3>
                                💰 Total Paid
                            </h3>

                            <h1>
                                ₹
                                {loading
                                    ? "..."
                                    : totalPaid
                                }
                            </h1>

                            <p>
                                Total payment amount
                            </p>

                        </div>


                        {/* =========================
                            CURRENT PLAN
                        ========================= */}

                        <div className="dashboard-card">

                            <h3>
                                🎬 Current Plan
                            </h3>

                            <h1>
                                {loading
                                    ? "..."
                                    : currentPlan
                                }
                            </h1>

                            <p>
                                Active subscription plan
                            </p>

                        </div>


                    </div>

                </div>

            </div>

        </div>

    );
}

export default Dashboard;