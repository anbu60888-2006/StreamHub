import {
    FaHome,
    FaUsers,
    FaBoxOpen,
    FaClipboardList,
    FaCreditCard,
    FaBell,
    FaUserShield,
    FaChartBar,
    FaCog,
    FaSignOutAlt
} from "react-icons/fa";

import {
    NavLink,
    useNavigate
} from "react-router-dom";

import "./AdminSidebar.css";


function AdminSidebar() {

    const navigate = useNavigate();


    // =========================
    // LOGOUT
    // =========================

    const handleLogout = () => {

        const confirmLogout =
            window.confirm(
                "Are you sure you want to logout?"
            );

        if (!confirmLogout) {
            return;
        }

        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("userId");
        localStorage.removeItem("name");
        localStorage.removeItem("adminId");

        navigate("/");
    };


    return (

        <aside className="admin-sidebar">


            {/* =========================
                LOGO
            ========================= */}

            <div className="admin-logo">

                <h2>
                    🎬 StreamHub
                </h2>

                <p>
                    Admin Panel
                </p>

            </div>


            {/* =========================
                MENU
            ========================= */}

            <ul className="admin-menu">


                {/* Dashboard */}

                <li>

                    <NavLink
                        to="/admin/dashboard"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >

                        <FaHome />

                        <span>
                            Dashboard
                        </span>

                    </NavLink>

                </li>


                {/* Users */}

                <li>

                    <NavLink
                        to="/admin/users"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >

                        <FaUsers />

                        <span>
                            Users
                        </span>

                    </NavLink>

                </li>


                {/* Plans */}

                <li>

                    <NavLink
                        to="/admin/plans"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >

                        <FaBoxOpen />

                        <span>
                            Plans
                        </span>

                    </NavLink>

                </li>


                {/* Subscriptions */}

                <li>

                    <NavLink
                        to="/admin/subscriptions"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >

                        <FaClipboardList />

                        <span>
                            Subscriptions
                        </span>

                    </NavLink>

                </li>


                {/* Payments */}

                <li>

                    <NavLink
                        to="/admin/payments"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >

                        <FaCreditCard />

                        <span>
                            Payments
                        </span>

                    </NavLink>

                </li>


                {/* Notifications */}

                <li>

                    <NavLink
                        to="/admin/notifications"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >

                        <FaBell />

                        <span>
                            Notifications
                        </span>

                    </NavLink>

                </li>


                {/* =========================
                    ADD VIDEO REMOVED
                ========================= */}


                {/* Admins */}

                <li>

                    <NavLink
                        to="/admin/admins"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >

                        <FaUserShield />

                        <span>
                            Admins
                        </span>

                    </NavLink>

                </li>


                {/* Reports */}

                <li>

                    <NavLink
                        to="/admin/reports"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >

                        <FaChartBar />

                        <span>
                            Reports
                        </span>

                    </NavLink>

                </li>


                {/* Settings */}

                <li>

                    <NavLink
                        to="/admin/settings"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >

                        <FaCog />

                        <span>
                            Settings
                        </span>

                    </NavLink>

                </li>

            </ul>


            {/* =========================
                LOGOUT
            ========================= */}

            <div className="admin-logout">

                <button
                    type="button"
                    onClick={handleLogout}
                >

                    <FaSignOutAlt />

                    <span>
                        Logout
                    </span>

                </button>

            </div>


        </aside>

    );

}


export default AdminSidebar;