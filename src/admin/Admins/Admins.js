import { useEffect, useState } from "react";

import AdminSidebar from "../../components/AdminSidebar/AdminSidebar";
import AdminNavbar from "../../components/AdminNavbar/AdminNavbar";

import AddAdminModal from "./AddAdminModal";

import {
    getAllAdmins,
    deleteAdmin
} from "../../services/adminService";

import "./Admins.css";


function Admins() {


    const [admins, setAdmins] = useState([]);

    const [showModal, setShowModal] = useState(false);


    useEffect(() => {

        loadAdmins();

    }, []);


    const loadAdmins = async () => {

        try {

            const response =
                await getAllAdmins();

            setAdmins(
                response.data
            );

        }
        catch (error) {

            console.error(
                "Load Admins Error:",
                error
            );

            alert(
                "Unable to load admins"
            );

        }

    };


    const handleDelete = async (id) => {


        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this admin?"
            );


        if (!confirmDelete) {

            return;

        }


        try {

            await deleteAdmin(id);


            alert(
                "Admin Deleted Successfully"
            );


            loadAdmins();

        }
        catch (error) {

            console.error(
                "Delete Admin Error:",
                error
            );


            alert(
                "Delete Failed"
            );

        }

    };


    return (


        <div className="dashboard">


            {/* ADMIN SIDEBAR */}

            <AdminSidebar />


            <div className="content">


                {/* ADMIN NAVBAR */}

                <AdminNavbar />


                <div className="admins-page">


                    {/* HEADER */}

                    <div className="admins-header">


                        <div>

                            <h2>

                                👨‍💼 Admin Management

                            </h2>


                            <p>

                                Manage all administrators

                            </p>

                        </div>


                        <button

                            className="add-btn"

                            onClick={() =>
                                setShowModal(true)
                            }

                        >

                            ➕ Add Admin

                        </button>


                    </div>


                    {/* TABLE */}


                    <table className="admins-table">


                        <thead>


                            <tr>


                                <th>

                                    ID

                                </th>


                                <th>

                                    Name

                                </th>


                                <th>

                                    Email

                                </th>


                                <th>

                                    Action

                                </th>


                            </tr>


                        </thead>


                        <tbody>


                            {


                                admins.length > 0 ?


                                    admins.map(

                                        (admin) => (


                                            <tr

                                                key={
                                                    admin.adminId
                                                }

                                            >


                                                <td>

                                                    {
                                                        admin.adminId
                                                    }

                                                </td>


                                                <td>

                                                    {
                                                        admin.name
                                                    }

                                                </td>


                                                <td>

                                                    {
                                                        admin.email
                                                    }

                                                </td>


                                                <td>


                                                    <button

                                                        className="edit-btn"

                                                    >

                                                        ✏️ Edit

                                                    </button>


                                                    <button

                                                        className="delete-btn"

                                                        onClick={() =>

                                                            handleDelete(

                                                                admin.adminId

                                                            )

                                                        }

                                                    >

                                                        🗑️ Delete

                                                    </button>


                                                </td>


                                            </tr>


                                        )

                                    )


                                    :


                                    <tr>


                                        <td

                                            colSpan="4"

                                            className="no-data"

                                        >

                                            No Admins Available

                                        </td>


                                    </tr>


                            }


                        </tbody>


                    </table>


                </div>


            </div>


            {/* ADD ADMIN MODAL */}


            <AddAdminModal


                show={showModal}


                onClose={() =>

                    setShowModal(false)

                }


                refresh={loadAdmins}


            />


        </div>


    );

}


export default Admins;