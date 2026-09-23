import { useState } from "react";
import { addAdmin } from "../../services/adminService";

function AddAdminModal({ show, onClose, refresh }) {

    const [admin, setAdmin] = useState({
        name: "",
        email: "",
        password: ""
    });

    if (!show) return null;

    const handleChange = (e) => {

        setAdmin({
            ...admin,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await addAdmin(admin);

            alert(response.data.message);

            refresh();

            onClose();

            setAdmin({
                name: "",
                email: "",
                password: ""
            });

        }
        catch (error) {

            console.log(error);

            if (error.response?.data?.message) {

                alert(error.response.data.message);

            }
            else {

                alert("Unable to Add Admin");

            }

        }

    };

    return (

        <div className="modal-backdrop">

            <div className="modal-box">

                <h3>Add New Admin</h3>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Name"
                        value={admin.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={admin.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={admin.password}
                        onChange={handleChange}
                        required
                    />

                    <div className="modal-buttons">

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="save-btn"
                        >
                            Save
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default AddAdminModal;