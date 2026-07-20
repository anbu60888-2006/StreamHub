import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import "./App.css";


// =========================
// PUBLIC PAGES
// =========================

import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import About from "./pages/About/About";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import NotFound from "./pages/NotFound/NotFound";


// =========================
// PROTECTED ROUTE
// =========================

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";


// =========================
// ADMIN PAGES
// =========================

import AdminDashboard from "./admin/Dashboard/Dashboard";
import Users from "./admin/Users/Users";
import AdminPlans from "./admin/Plans/Plans";
import Subscriptions from "./admin/Subscriptions/Subscriptions";
import Payments from "./admin/Payments/Payments";
import Notifications from "./admin/Notifications/Notifications";
import Admins from "./admin/Admins/Admins";
import Reports from "./admin/Reports/Reports";
import Settings from "./admin/Settings/Settings";


// =========================
// USER PAGES
// =========================

import UserDashboard from "./user/Dashboard/Dashboard";
import UserPlans from "./user/Plans/Plans";
import UserSubscriptions from "./user/Subscriptions/Subscriptions";
import UserPayments from "./user/Payments/Payments";
import UserNotifications from "./user/Notifications/Notifications";
import UserProfile from "./user/Profile/Profile";


function App() {


    return (


        <BrowserRouter>


            <Routes>


                {/* =========================
                    PUBLIC ROUTES
                ========================= */}


                <Route

                    path="/"

                    element={

                        <Home />

                    }

                />


                <Route

                    path="/login"

                    element={

                        <Login />

                    }

                />


                <Route

                    path="/register"

                    element={

                        <Register />

                    }

                />


                <Route

                    path="/about"

                    element={

                        <About />

                    }

                />


                <Route

                    path="/forgot-password"

                    element={

                        <ForgotPassword />

                    }

                />


                {/* =========================
                    USER ROUTES
                ========================= */}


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


                {/* =========================
                    ADMIN ROUTES
                ========================= */}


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


                {/* =========================
                    404 PAGE
                ========================= */}


                <Route

                    path="*"

                    element={

                        <NotFound />

                    }

                />


            </Routes>


        </BrowserRouter>

    );

}


export default App;