import { useEffect, useState } from "react";

import {
    FaSearch,
    FaTrash
} from "react-icons/fa";

import AdminSidebar from "../../components/AdminSidebar/AdminSidebar";
import AdminNavbar from "../../components/AdminNavbar/AdminNavbar";

import {
    getAllUsers,
    deleteUser
} from "../../services/userService";

import "./Users.css";


function Users() {

    const [users, setUsers] = useState([]);

    const [filteredUsers, setFilteredUsers] = useState([]);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);


    // =========================
    // LOAD USERS
    // =========================

    useEffect(() => {

        loadUsers();

    }, []);


    // =========================
    // SEARCH USERS
    // =========================

    useEffect(() => {

        const searchText =
            search.toLowerCase().trim();


        const result = users.filter((user) => {

            const name =
                user.name?.toLowerCase() || "";

            const email =
                user.email?.toLowerCase() || "";

            const phone =
                user.phone?.toLowerCase() || "";


            return (
                name.includes(searchText) ||
                email.includes(searchText) ||
                phone.includes(searchText)
            );

        });


        setFilteredUsers(result);

    }, [search, users]);


    // =========================
    // GET ALL USERS
    // =========================

    const loadUsers = async () => {

        try {

            setLoading(true);

            const response =
                await getAllUsers();


            // =========================
            // SORT BY DATABASE ID
            // =========================

            const userData =
                response.data || [];


            const sortedUsers =
                [...userData].sort(
                    (a, b) =>
                        Number(a.userId) -
                        Number(b.userId)
                );


            setUsers(sortedUsers);

        }
        catch (error) {

            console.error(
                "Load Users Error:",
                error
            );

            alert(
                "Unable to load users"
            );

        }
        finally {

            setLoading(false);

        }

    };


    // =========================
    // DELETE USER
    // =========================

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this user?"
            );


        if (!confirmDelete) {
            return;
        }


        try {

            await deleteUser(id);


            alert(
                "User Deleted Successfully"
            );


            // =========================
            // REMOVE USER FROM UI
            // =========================

            setUsers((previousUsers) =>
                previousUsers.filter(
                    (user) =>
                        user.userId !== id
                )
            );

        }
        catch (error) {

            console.error(
                "Delete User Error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Unable to delete user"
            );

        }

    };


    return (

        <div>

            <AdminSidebar />


            <main className="admin-main-content">

                <AdminNavbar />


                <section className="users-page">


                    {/* =========================
                        HEADER
                    ========================= */}

                    <div className="users-header">

                        <div className="users-title">

                            <h2>
                                👥 Users Management
                            </h2>

                            <p>
                                Manage all registered users
                            </p>

                        </div>


                        {/* =========================
                            SEARCH
                        ========================= */}

                        <div className="search-box">

                            <FaSearch />

                            <input
                                type="text"
                                placeholder="Search User..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                    </div>


                    {/* =========================
                        LOADING
                    ========================= */}

                    {loading ? (

                        <div className="loading-container">

                            <h2 className="loading">
                                Loading Users...
                            </h2>

                        </div>

                    ) : (

                        <div className="users-table-wrapper">

                            <table className="users-table">


                                {/* =========================
                                    TABLE HEADER
                                ========================= */}

                                <thead>

                                    <tr>

                                        <th>ID</th>

                                        <th>Name</th>

                                        <th>Email</th>

                                        <th>Phone</th>

                                        <th>Action</th>

                                    </tr>

                                </thead>


                                {/* =========================
                                    TABLE BODY
                                ========================= */}

                                <tbody>

                                    {filteredUsers.length > 0 ? (

                                        filteredUsers.map(
                                            (user, index) => (

                                                <tr
                                                    key={
                                                        user.userId
                                                    }
                                                >


                                                    {/* =========================
                                                        SERIAL NUMBER
                                                    ========================= */}

                                                    <td>
                                                        {index + 1}
                                                    </td>


                                                    <td>
                                                        {user.name}
                                                    </td>


                                                    <td>
                                                        {user.email}
                                                    </td>


                                                    <td>
                                                        {user.phone}
                                                    </td>


                                                    <td>

                                                        <button
                                                            type="button"
                                                            className="delete-btn"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    user.userId
                                                                )
                                                            }
                                                        >

                                                            <FaTrash />

                                                            <span>
                                                                Delete
                                                            </span>

                                                        </button>

                                                    </td>

                                                </tr>

                                            )
                                        )

                                    ) : (

                                        <tr>

                                            <td
                                                colSpan="5"
                                                className="no-data"
                                            >
                                                No Users Found
                                            </td>

                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </section>

            </main>

        </div>

    );

}


export default Users;