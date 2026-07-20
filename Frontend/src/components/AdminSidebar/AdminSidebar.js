import {
    FaHome,
    FaUsers,
    FaBoxOpen,
    FaCreditCard,
    FaBell,
    FaUserShield,
    FaChartBar,
    FaSignOutAlt,
    FaClipboardList,
    FaCog
} from "react-icons/fa";

import {
    NavLink,
    useNavigate
} from "react-router-dom";

import "./AdminSidebar.css";


function AdminSidebar() {


    const navigate = useNavigate();


    const handleLogout = () => {


        const confirmLogout =

            window.confirm(

                "Are you sure you want to logout?"

            );


        if (!confirmLogout) {

            return;

        }


        localStorage.clear();


        alert(

            "Logged Out Successfully"

        );


        navigate("/login");

    };


    return (


        <div className="sidebar">


            {/* LOGO */}

            <div className="logo">

                <h2>

                    🎬 StreamHub

                </h2>


                <p>

                    Admin Panel

                </p>

            </div>


            {/* MENU */}

            <ul className="menu">


                {/* DASHBOARD */}

                <NavLink

                    to="/admin/dashboard"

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


                {/* USERS */}

                <NavLink

                    to="/admin/users"

                    className={({ isActive }) =>

                        isActive

                            ? "menu-link active"

                            : "menu-link"

                    }

                >

                    <li>

                        <FaUsers />

                        <span>

                            Users

                        </span>

                    </li>

                </NavLink>


                {/* PLANS */}

                <NavLink

                    to="/admin/plans"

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


                {/* SUBSCRIPTIONS */}

                <NavLink

                    to="/admin/subscriptions"

                    className={({ isActive }) =>

                        isActive

                            ? "menu-link active"

                            : "menu-link"

                    }

                >

                    <li>

                        <FaClipboardList />

                        <span>

                            Subscriptions

                        </span>

                    </li>

                </NavLink>


                {/* PAYMENTS */}

                <NavLink

                    to="/admin/payments"

                    className={({ isActive }) =>

                        isActive

                            ? "menu-link active"

                            : "menu-link"

                    }

                >

                    <li>

                        <FaCreditCard />

                        <span>

                            Payments

                        </span>

                    </li>

                </NavLink>


                {/* NOTIFICATIONS */}

                <NavLink

                    to="/admin/notifications"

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


                {/* ADMINS */}

                <NavLink

                    to="/admin/admins"

                    className={({ isActive }) =>

                        isActive

                            ? "menu-link active"

                            : "menu-link"

                    }

                >

                    <li>

                        <FaUserShield />

                        <span>

                            Admins

                        </span>

                    </li>

                </NavLink>


                {/* REPORTS */}

                <NavLink

                    to="/admin/reports"

                    className={({ isActive }) =>

                        isActive

                            ? "menu-link active"

                            : "menu-link"

                    }

                >

                    <li>

                        <FaChartBar />

                        <span>

                            Reports

                        </span>

                    </li>

                </NavLink>


                {/* SETTINGS */}

                <NavLink

                    to="/admin/settings"

                    className={({ isActive }) =>

                        isActive

                            ? "menu-link active"

                            : "menu-link"

                    }

                >

                    <li>

                        <FaCog />

                        <span>

                            Settings

                        </span>

                    </li>

                </NavLink>


            </ul>


            {/* LOGOUT */}

            <div className="bottom-menu">


                <div

                    className="logout"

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


export default AdminSidebar;