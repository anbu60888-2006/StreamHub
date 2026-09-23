import "./AdminNavbar.css";


function AdminNavbar() {


    const name =
        localStorage.getItem("name") || "Admin";


    const today =
        new Date().toLocaleDateString(

            "en-IN",

            {

                weekday: "long",

                day: "numeric",

                month: "long",

                year: "numeric"

            }

        );


    return (

        <header className="admin-topbar">


            <div className="admin-navbar-left">

                <h2>

                    🛡️ Welcome Admin, {name}

                </h2>


                <p>

                    {today}

                </p>

            </div>


        </header>

    );

}


export default AdminNavbar;