import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Register.css";

function Register() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");

    const [otpSent, setOtpSent] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);

    const [registerData, setRegisterData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",

        dateOfBirth: "",
        age: "",
        gender: "",

        address: "",
        city: "",
        state: "",
        country: "",
        pincode: "",

        employeeId: "",
        department: "",
        designation: "",

        profilePhoto: ""
    });


    // =========================
    // SEND OTP
    // =========================
    const handleSendOtp = async () => {

        if (!email) {
            alert("Please enter your email");
            return;
        }

        try {

            const response = await axios.post(
                "https://localhost:7264/api/Users/send-otp",
                {
                    email: email
                }
            );

            alert(response.data.message);

            setOtpSent(true);

        }
        catch (error) {

            alert(
                error.response?.data?.message ||
                "OTP Send Failed"
            );

        }
    };


    // =========================
    // VERIFY OTP
    // =========================
    const handleVerifyOtp = async () => {

        if (!otp) {
            alert("Please enter OTP");
            return;
        }

        try {

            const response = await axios.post(
                "https://localhost:7264/api/Users/verify-otp",
                {
                    email: email,
                    otp: otp
                }
            );

            alert(response.data.message);

            setOtpVerified(true);

            setRegisterData({
                ...registerData,
                email: email
            });

        }
        catch (error) {

            alert(
                error.response?.data?.message ||
                "OTP Verification Failed"
            );

        }
    };


    // =========================
    // HANDLE INPUT CHANGE
    // =========================
    const handleChange = (e) => {

        const { name, value } = e.target;

        if (name === "dateOfBirth") {

            const dob = new Date(value);
            const today = new Date();

            let age =
                today.getFullYear() -
                dob.getFullYear();

            const month =
                today.getMonth() -
                dob.getMonth();

            if (
                month < 0 ||
                (
                    month === 0 &&
                    today.getDate() < dob.getDate()
                )
            ) {
                age--;
            }

            setRegisterData({
                ...registerData,
                dateOfBirth: value,
                age: age
            });

            return;
        }

        setRegisterData({
            ...registerData,
            [name]: value
        });
    };


    // =========================
    // REGISTER
    // =========================
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!otpVerified) {
            alert("Please verify your email first");
            return;
        }

        if (
            registerData.password !==
            registerData.confirmPassword
        ) {
            alert(
                "Password and Confirm Password do not match"
            );

            return;
        }

        try {

            const response = await axios.post(
                "https://localhost:7264/api/Users/register",
                registerData
            );

            alert(response.data.message);

            navigate("/login");

        }
        catch (error) {

            alert(
                error.response?.data?.message ||
                "Registration Failed"
            );

        }
    };


    return (

        <div className="register-page">

            <div className="register-card">

                <h2>Create Account 🚀</h2>

                <p>
                    Create your StreamHub account
                </p>


                {/* =========================
                    EMAIL VERIFICATION
                ========================= */}

                <div className="mb-3">

                    <label>Email</label>

                    <input
                        type="email"
                        className="form-control"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        disabled={otpVerified}
                        required
                    />

                </div>


                {!otpVerified && (

                    <button
                        type="button"
                        className="btn btn-warning w-100 mb-3"
                        onClick={handleSendOtp}
                    >
                        Send OTP
                    </button>

                )}


                {otpSent && !otpVerified && (

                    <>

                        <div className="mb-3">

                            <label>Enter OTP</label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter 6 Digit OTP"
                                value={otp}
                                onChange={(e) =>
                                    setOtp(e.target.value)
                                }
                            />

                        </div>


                        <button
                            type="button"
                            className="btn btn-success w-100 mb-4"
                            onClick={handleVerifyOtp}
                        >
                            Verify OTP
                        </button>

                    </>

                )}


                {otpVerified && (

                    <>

                        <div className="alert alert-success">
                            Email Verified Successfully ✅
                        </div>


                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">

                                <label>Name</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="name"
                                    value={registerData.name}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <div className="mb-3">

                                <label>Phone</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="phone"
                                    value={registerData.phone}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <div className="mb-3">

                                <label>Password</label>

                                <input
                                    type="password"
                                    className="form-control"
                                    name="password"
                                    value={registerData.password}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <div className="mb-3">

                                <label>Confirm Password</label>

                                <input
                                    type="password"
                                    className="form-control"
                                    name="confirmPassword"
                                    value={registerData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <div className="mb-3">

                                <label>Date of Birth</label>

                                <input
                                    type="date"
                                    className="form-control"
                                    name="dateOfBirth"
                                    value={registerData.dateOfBirth}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            <div className="mb-3">

                                <label>Age</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    value={registerData.age}
                                    readOnly
                                />

                            </div>


                            <div className="mb-3">

                                <label>Gender</label>

                                <select
                                    className="form-control"
                                    name="gender"
                                    value={registerData.gender}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="">
                                        Select Gender
                                    </option>

                                    <option value="Male">
                                        Male
                                    </option>

                                    <option value="Female">
                                        Female
                                    </option>

                                    <option value="Other">
                                        Other
                                    </option>

                                </select>

                            </div>


                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                            >
                                Register
                            </button>

                        </form>

                    </>

                )}


                <div className="text-center mt-4">

                    Already have an account?{" "}

                    <Link to="/login">
                        Login
                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Register;