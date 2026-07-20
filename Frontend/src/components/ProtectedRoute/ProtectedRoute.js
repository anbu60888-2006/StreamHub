import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {

    const token = localStorage.getItem("token");

    const userRole = localStorage.getItem("role");


    // =========================
    // USER NOT LOGGED IN
    // =========================

    if (!token) {

        return (

            <Navigate

                to="/login"

                replace

            />

        );

    }


    // =========================
    // ROLE MISMATCH
    // =========================

    if (role && userRole !== role) {


        if (userRole === "Admin") {

            return (

                <Navigate

                    to="/admin/dashboard"

                    replace

                />

            );

        }


        if (userRole === "User") {

            return (

                <Navigate

                    to="/user/dashboard"

                    replace

                />

            );

        }


        return (

            <Navigate

                to="/login"

                replace

            />

        );

    }


    // =========================
    // ACCESS GRANTED
    // =========================

    return children;

}


export default ProtectedRoute;