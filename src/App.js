import {
    BrowserRouter,
    Routes,
    Route,
    useNavigate,
    useLocation
} from "react-router-dom";

import { FaRobot } from "react-icons/fa";

import "./App.css";

// =====================================================
// PUBLIC PAGES
// =====================================================

import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import About from "./pages/About/About";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import NotFound from "./pages/NotFound/NotFound";

// =====================================================
// AI RECOMMENDATION
// =====================================================

import AIRecommendation from "./user/AIRecommendation/AIRecommendation";

// =====================================================
// PROTECTED ROUTE
// =====================================================

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

// =====================================================
// ADMIN PAGES
// =====================================================

import AdminDashboard from "./admin/Dashboard/Dashboard";
import Users from "./admin/Users/Users";
import AdminPlans from "./admin/Plans/Plans";
import Subscriptions from "./admin/Subscriptions/Subscriptions";
import Payments from "./admin/Payments/Payments";
import Notifications from "./admin/Notifications/Notifications";
import Admins from "./admin/Admins/Admins";
import Reports from "./admin/Reports/Reports";
import Settings from "./admin/Settings/Settings";

// =====================================================
// ADMIN VIDEO PAGE
// =====================================================

import AddVideo from "./pages/Admin/AddVideo";

// =====================================================
// USER PAGES
// =====================================================

import UserDashboard from "./user/Dashboard/Dashboard";
import UserPlans from "./user/Plans/Plans";
import UserSubscriptions from "./user/Subscriptions/Subscriptions";
import UserPayments from "./user/Payments/Payments";
import UserNotifications from "./user/Notifications/Notifications";
import UserProfile from "./user/Profile/Profile";
import UserVideos from "./user/Videos/Videos";


// =====================================================
// GLOBAL BACK BUTTON
// =====================================================

function BackButton() {

    const navigate = useNavigate();
    const location = useLocation();

    if (location.pathname === "/") {
        return null;
    }

    const handleBack = () => {

        if (window.history.length > 1) {

            navigate(-1);

        } else {

            const role = localStorage.getItem("role");

            if (role === "Admin") {

                navigate("/admin/dashboard");

            } else if (role === "User") {

                navigate("/user/dashboard");

            } else {

                navigate("/");

            }
        }
    };

    return (

        <button
            onClick={handleBack}
            style={{
                position: "fixed",
                top: "8px",
                left: "10px",
                zIndex: 9999,

                width: "65px",
                height: "30px",

                padding: "0",

                border: "none",
                borderRadius: "6px",

                background: "#2563eb",
                color: "#ffffff",

                fontSize: "12px",
                fontWeight: "600",

                cursor: "pointer",

                display: "flex",
                alignItems: "center",
                justifyContent: "center",

                boxShadow:
                    "0 2px 6px rgba(0,0,0,0.20)"
            }}
        >
            ← Back
        </button>

    );
}


// =====================================================
// AI FLOATING BUTTON
// =====================================================

function AIFloatingButton() {

    const navigate = useNavigate();
    const location = useLocation();

    const role = localStorage.getItem("role");

    // Login pannala na button show panna vendam
    if (!role) {
        return null;
    }

    // AI page-la already irundha button hide
    if (
        location.pathname === "/user/ai-recommendation" ||
        location.pathname === "/admin/ai-recommendation"
    ) {
        return null;
    }

    const handleAIAdvisor = () => {

        if (role === "Admin") {

            navigate("/admin/ai-recommendation");

        } else {

            navigate("/user/ai-recommendation");

        }
    };

    return (

        <button
            onClick={handleAIAdvisor}
            className="ai-floating-button"
            title="AI Plan Advisor"
        >

            <FaRobot />

            <span>
                AI Plan Advisor
            </span>

        </button>

    );
}


// =====================================================
// APP ROUTES
// =====================================================

function AppRoutes() {

    return (

        <>

            {/* GLOBAL BACK BUTTON */}

            <BackButton />


            <Routes>

                {/* =================================================
                    PUBLIC ROUTES
                ================================================= */}

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/about"
                    element={<About />}
                />

                <Route
                    path="/forgot-password"
                    element={<ForgotPassword />}
                />


                {/* =================================================
                    USER ROUTES
                ================================================= */}

                <Route
                    path="/user/dashboard"
                    element={
                        <ProtectedRoute role="User">
                            <UserDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/user/plans"
                    element={
                        <ProtectedRoute role="User">
                            <UserPlans />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/user/subscriptions"
                    element={
                        <ProtectedRoute role="User">
                            <UserSubscriptions />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/user/payments"
                    element={
                        <ProtectedRoute role="User">
                            <UserPayments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/user/notifications"
                    element={
                        <ProtectedRoute role="User">
                            <UserNotifications />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/user/profile"
                    element={
                        <ProtectedRoute role="User">
                            <UserProfile />
                        </ProtectedRoute>
                    }
                />


                {/* USER VIDEOS */}

                <Route
                    path="/user/videos"
                    element={
                        <ProtectedRoute role="User">
                            <UserVideos />
                        </ProtectedRoute>
                    }
                />


                {/* USER AI */}

                <Route
                    path="/user/ai-recommendation"
                    element={
                        <ProtectedRoute role="User">
                            <AIRecommendation />
                        </ProtectedRoute>
                    }
                />


                {/* =================================================
                    ADMIN ROUTES
                ================================================= */}

                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute role="Admin">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/users"
                    element={
                        <ProtectedRoute role="Admin">
                            <Users />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/plans"
                    element={
                        <ProtectedRoute role="Admin">
                            <AdminPlans />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/subscriptions"
                    element={
                        <ProtectedRoute role="Admin">
                            <Subscriptions />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/payments"
                    element={
                        <ProtectedRoute role="Admin">
                            <Payments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/notifications"
                    element={
                        <ProtectedRoute role="Admin">
                            <Notifications />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/admins"
                    element={
                        <ProtectedRoute role="Admin">
                            <Admins />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/reports"
                    element={
                        <ProtectedRoute role="Admin">
                            <Reports />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/settings"
                    element={
                        <ProtectedRoute role="Admin">
                            <Settings />
                        </ProtectedRoute>
                    }
                />


                {/* ADMIN ADD VIDEO */}

                <Route
                    path="/admin/add-video"
                    element={
                        <ProtectedRoute role="Admin">
                            <AddVideo />
                        </ProtectedRoute>
                    }
                />


                {/* =================================================
                    ADMIN AI RECOMMENDATION
                ================================================= */}

                <Route
                    path="/admin/ai-recommendation"
                    element={
                        <ProtectedRoute role="Admin">
                            <AIRecommendation />
                        </ProtectedRoute>
                    }
                />


                {/* =================================================
                    404
                ================================================= */}

                <Route
                    path="*"
                    element={<NotFound />}
                />

            </Routes>


            {/* =================================================
                FLOATING AI BUTTON
            ================================================= */}

            <AIFloatingButton />

        </>

    );
}


// =====================================================
// MAIN APP
// =====================================================

function App() {

    return (

        <BrowserRouter>

            <AppRoutes />

        </BrowserRouter>

    );
}

export default App;