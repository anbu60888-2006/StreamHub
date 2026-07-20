import {
    FaHome,
    FaBoxOpen,
    FaCreditCard,
    FaBell,
    FaUser,
    FaSignOutAlt
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";
import "./UserSidebar.css";

function UserSidebar() {

    const navigate = useNavigate();

    const handleLogout = () => {

        const confirmLogout = window.confirm("Are you sure you want to logout?");

        if (!confirmLogout) return;

        localStorage.clear();

        alert("Logged Out Successfully");

        navigate("/login");

    };

    return (

        <div className="sidebar">

            <div className="logo">

                <h2>🎬 StreamHub</h2>

                <p>User Panel</p>

            </div>

            <ul className="menu">

                <NavLink
                    to="/user/dashboard"
                    className={({ isActive }) =>
                        isActive ? "menu-link active" : "menu-link"
                    }
                >
                    <li>
                        <FaHome />
                        <span>Dashboard</span>
                    </li>
                </NavLink>

                <NavLink
                    to="/user/plans"
                    className={({ isActive }) =>
                        isActive ? "menu-link active" : "menu-link"
                    }
                >
                    <li>
                        <FaBoxOpen />
                        <span>Plans</span>
                    </li>
                </NavLink>

                <NavLink
                    to="/user/subscriptions"
                    className={({ isActive }) =>
                        isActive ? "menu-link active" : "menu-link"
                    }
                >
                    <li>
                        <FaBoxOpen />
                        <span>My Subscription</span>
                    </li>
                </NavLink>

                <NavLink
                    to="/user/payments"
                    className={({ isActive }) =>
                        isActive ? "menu-link active" : "menu-link"
                    }
                >
                    <li>
                        <FaCreditCard />
                        <span>Payment History</span>
                    </li>
                </NavLink>

                <NavLink
                    to="/user/notifications"
                    className={({ isActive }) =>
                        isActive ? "menu-link active" : "menu-link"
                    }
                >
                    <li>
                        <FaBell />
                        <span>Notifications</span>
                    </li>
                </NavLink>

                <NavLink
                    to="/user/profile"
                    className={({ isActive }) =>
                        isActive ? "menu-link active" : "menu-link"
                    }
                >
                    <li>
                        <FaUser />
                        <span>Profile</span>
                    </li>
                </NavLink>

            </ul>

            <div className="bottom-menu">

                <div
                    className="item logout"
                    onClick={handleLogout}
                >
                    <FaSignOutAlt />
                    <span>Logout</span>
                </div>

            </div>

        </div>

    );

}

export default UserSidebar;