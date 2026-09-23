import {
    FaHome,
    FaBoxOpen,
    FaCreditCard,
    FaBell,
    FaUser,
    FaSignOutAlt,
    FaVideo
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";

import "./UserSidebar.css";

function UserSidebar() {

    const navigate = useNavigate();

    const handleLogout = () => {

        const confirmLogout = window.confirm(
            "Are you sure you want to logout?"
        );

        if (!confirmLogout) return;

        localStorage.clear();

        alert("Logged Out Successfully");

        navigate("/login");
    };

    return (

        <div className="sidebar">

            {/* =========================
                LOGO
            ========================= */}

            <div className="logo">

                <h2>🎬 StreamHub</h2>

                <p>User Panel</p>

            </div>


            {/* =========================
                MENU
            ========================= */}

            <ul className="menu">

                {/* DASHBOARD */}

                <NavLink
                    to="/user/dashboard"
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >

                    <li>

                        <FaHome />

                        <span>
                            Dashboard
                        </span>

                    </li>

                </NavLink>


                {/* PLANS */}

                <NavLink
                    to="/user/plans"
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >

                    <li>

                        <FaBoxOpen />

                        <span>
                            Plans
                        </span>

                    </li>

                </NavLink>


                {/* MY SUBSCRIPTION */}

                <NavLink
                    to="/user/subscriptions"
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >

                    <li>

                        <FaBoxOpen />

                        <span>
                            My Subscription
                        </span>

                    </li>

                </NavLink>


                {/* PAYMENT HISTORY */}

                <NavLink
                    to="/user/payments"
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >

                    <li>

                        <FaCreditCard />

                        <span>
                            Payment History
                        </span>

                    </li>

                </NavLink>


                {/* NOTIFICATIONS */}

                <NavLink
                    to="/user/notifications"
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >

                    <li>

                        <FaBell />

                        <span>
                            Notifications
                        </span>

                    </li>

                </NavLink>


                {/* =========================
                    VIDEOS
                ========================= */}

                <NavLink
                    to="/user/videos"
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >

                    <li>

                        <FaVideo />

                        <span>
                            Videos
                        </span>

                    </li>

                </NavLink>


                {/* PROFILE */}

                <NavLink
                    to="/user/profile"
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >

                    <li>

                        <FaUser />

                        <span>
                            Profile
                        </span>

                    </li>

                </NavLink>

            </ul>


            {/* =========================
                LOGOUT
            ========================= */}

            <div className="bottom-menu">

                <div
                    className="item logout"
                    onClick={handleLogout}
                >

                    <FaSignOutAlt />

                    <span>
                        Logout
                    </span>

                </div>

            </div>

        </div>

    );
}

export default UserSidebar;