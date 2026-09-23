import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { forgotPassword } from "../../services/authService";
import "./ForgotPassword.css";

function ForgotPassword() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        phone: "",
        newPassword: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await forgotPassword(formData);

            alert(response.data.message);

            navigate("/login");

        }
        catch (error) {

            if (error.response?.data?.message) {
                alert(error.response.data.message);
            }
            else {
                alert("Unable to Reset Password");
            }

        }

    };

    return (

        <div className="forgot-page">

            <div className="forgot-card">

                <h2>Forgot Password 🔑</h2>

                <p>Enter your Email, Phone Number and New Password.</p>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">

                        <label>Email</label>

                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter Email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label>Phone Number</label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Phone Number"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-4">

                        <label>New Password</label>

                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter New Password"
                            name="newPassword"
                            value={formData.newPassword}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                    >
                        Reset Password
                    </button>

                </form>

            </div>

        </div>

    );

}

export default ForgotPassword; 