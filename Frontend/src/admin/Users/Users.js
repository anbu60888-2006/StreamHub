import { useEffect, useState } from "react";
import { FaSearch, FaTrash } from "react-icons/fa";
import AdminSidebar from "../../components/AdminSidebar/AdminSidebar";
import AdminNavbar from "../../components/AdminNavbar/AdminNavbar";
import { getAllUsers, deleteUser } from "../../services/userService";
import "./Users.css";

function Users() {

    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadUsers();
    }, []);

    useEffect(() => {

        const result = users.filter((user) =>
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase())
        );

        setFilteredUsers(result);

    }, [search, users]);

    const loadUsers = async () => {

        try {

            const response = await getAllUsers();

            setUsers(response.data);
            setFilteredUsers(response.data);

        }
        catch {

            alert("Unable to load users");

        }
        finally {

            setLoading(false);

        }

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this user?"))
            return;

        try {

            await deleteUser(id);

            loadUsers();

            alert("User Deleted Successfully");

        }
        catch {

            alert("Unable to delete user");

        }

    };

    return (

        <div className="dashboard">

            <AdminSidebar />

            <div className="content">

                <AdminNavbar />

                <div className="users-page">

                    <div className="users-header">

                        <div>

                            <h2>👥 Users Management</h2>

                            <p>Manage all registered users</p>

                        </div>

                        <div className="search-box">

                            <FaSearch />

                            <input
                                type="text"
                                placeholder="Search User..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                            />

                        </div>

                    </div>

                    {

                        loading ?

                            <h2 className="loading">
                                Loading...
                            </h2>

                            :

                            <table className="users-table">

                                <thead>

                                    <tr>

                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Action</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {

                                        filteredUsers.length > 0 ?

                                            filteredUsers.map((user) => (

                                                <tr key={user.userId}>

                                                    <td>{user.userId}</td>

                                                    <td>{user.name}</td>

                                                    <td>{user.email}</td>

                                                    <td>{user.phone}</td>

                                                    <td>

                                                        <button
                                                            className="delete-btn"
                                                            onClick={() =>
                                                                handleDelete(user.userId)
                                                            }
                                                        >

                                                            <FaTrash />

                                                            Delete

                                                        </button>

                                                    </td>

                                                </tr>

                                            ))

                                            :

                                            <tr>

                                                <td
                                                    colSpan="5"
                                                    className="no-data"
                                                >

                                                    No Users Found

                                                </td>

                                            </tr>

                                    }

                                </tbody>

                            </table>

                    }

                </div>

            </div>

        </div>

    );

}

export default Users;