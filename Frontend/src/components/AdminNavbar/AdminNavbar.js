import { useNavigate } from "react-router-dom";

import "./AdminNavbar.css";


function AdminNavbar() {


    const navigate = useNavigate();


    const name =
        localStorage.getItem("name") || "Admin";


    const today = new Date().toLocaleDateString(

        "en-IN",

        {

            weekday: "long",

            day: "numeric",

            month: "long",

            year: "numeric"

        }

    );


    const handleLogout = () => {


        const confirmLogout =

            window.confirm(

                "Are you sure you want to logout?"

            );


        if (!confirmLogout) {

            return;

        }


        localStorage.removeItem("token");

        localStorage.removeItem("userId");

        localStorage.removeItem("name");

        localStorage.removeItem("role");


        navigate("/login");

    };


    return (


        <div className="topbar">


            <div className="navbar-left">


                <h2>

                    🛡️ Welcome Admin, {name}

                </h2>


                <p>

                    {today}

                </p>


            </div>


            <div className="navbar-right">


                <button

                    className="navbar-logout-btn"

                    onClick={handleLogout}

                >

                    🚪 Logout

                </button>


            </div>


        </div>

    );

}


export default AdminNavbar;