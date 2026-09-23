import {
    FaHome,
    FaUsers,
    FaBoxOpen,
    FaCreditCard,
    FaBell,
    FaUserShield,
    FaChartBar,
    FaCog,
    FaSignOutAlt
} from "react-icons/fa";

import { Link } from "react-router-dom";

import "./Sidebar.css";

function Sidebar() {

    return (

        <div className="sidebar">

            <div className="logo">
                <h2>🎬 StreamHub</h2>
                <p>Admin Panel</p>
            </div>

            <ul className="menu">

                <Link to="/admin/dashboard" className="menu-link">
                    <li>
                        <FaHome />
                        <span>Dashboard</span>
                    </li>
                </Link>

                <Link to="/admin/users" className="menu-link">
                    <li>
                        <FaUsers />
                        <span>Users</span>
                    </li>
                </Link>

                <Link to="/admin/plans" className="menu-link">
                    <li>
                        <FaBoxOpen />
                        <span>Plans</span>
                    </li>
                </Link>

                <Link to="/admin/subscriptions" className="menu-link">
                    <li>
                        <FaBoxOpen />
                        <span>Subscriptions</span>
                    </li>
                </Link>
                <Link to="/admin/payments" className="menu-link">
    <li>
        <FaCreditCard />
        <span>Payments</span>
    </li>
</Link>
<Link to="/admin/notifications" className="menu-link">

    <li>

        <FaBell />

        <span>Notifications</span>

    </li>

</Link>
<Link to="/admin/admins" className="menu-link">

    <li>

        <FaUserShield />

        <span>Admins</span>

    </li>

</Link>
<Link to="/admin/reports" className="menu-link">

    <li>

        <FaChartBar />

        <span>Reports</span>

    </li>

</Link>

            </ul>

            <div className="bottom-menu">

                <div className="item">
                    <FaCog />
                    <span>Settings</span>
                </div>

                <div className="item logout">
                    <FaSignOutAlt />
                    <span>Logout</span>
                </div>

            </div>

        </div>

    );

}

export default Sidebar;