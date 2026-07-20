import { useNavigate } from "react-router-dom";

import AdminSidebar from "../../components/AdminSidebar/AdminSidebar";
import AdminNavbar from "../../components/AdminNavbar/AdminNavbar";

import "./Settings.css";


function Settings() {


    const navigate = useNavigate();


    const handleLogout = () => {


        const confirmLogout =
            window.confirm(
                "Are you sure you want to logout?"
            );


        if (!confirmLogout) {

            return;

        }


        // Remove login data

        localStorage.removeItem("token");

        localStorage.removeItem("userId");

        localStorage.removeItem("name");

        localStorage.removeItem("role");


        // Go to login page

        navigate("/login");

    };


    return (


        <div className="dashboard">


            {/* ADMIN SIDEBAR */}

            <AdminSidebar />


            <div className="content">


                {/* ADMIN NAVBAR */}

                <AdminNavbar />


                <div className="settings-page">


                    <h2>

                        ⚙️ Settings

                    </h2>


                    {/* APPLICATION */}

                    <div className="settings-card">


                        <h3>

                            📱 Application

                        </h3>


                        <p>

                            <strong>

                                Project :

                            </strong>


                            StreamHub

                        </p>


                        <p>

                            <strong>

                                Version :

                            </strong>


                            1.0

                        </p>


                        <p>

                            <strong>

                                Developer :

                            </strong>


                            Anbuselvan

                        </p>


                    </div>


                    {/* ACCOUNT */}

                    <div className="settings-card">


                        <h3>

                            👤 Account

                        </h3>


                        <button

                            className="logout-btn"

                            onClick={handleLogout}

                        >

                            🚪 Logout

                        </button>


                    </div>


                </div>


            </div>


        </div>

    );

}


export default Settings;