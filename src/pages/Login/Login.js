import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
    userLogin,
    adminLogin
} from "../../services/authService";

import "./Login.css";


function Login() {

    const navigate = useNavigate();

    // =========================
    // LOGIN DATA
    // =========================

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    // =========================
    // SHOW / HIDE PASSWORD
    // =========================

    const [showPassword, setShowPassword] = useState(false);


    // =========================
    // HANDLE INPUT
    // =========================

    const handleChange = (e) => {

        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });

    };


    // =========================
    // HANDLE LOGIN
    // =========================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            // =================================================
            // TRY USER LOGIN
            // =================================================

            try {

                const response =
                    await userLogin(loginData);

                console.log(
                    "USER LOGIN SUCCESS:",
                    response.data
                );

                // =========================
                // SAVE USER LOGIN DATA
                // =========================

                localStorage.setItem(
                    "token",
                    response.data.token
                );

                localStorage.setItem(
                    "userId",
                    response.data.userId.toString()
                );

                localStorage.setItem(
                    "role",
                    response.data.role
                );

                localStorage.setItem(
                    "name",
                    response.data.name
                );

                alert(
                    response.data.message
                );

                // =========================
                // USER DASHBOARD
                // =========================

                navigate(
                    "/user/dashboard"
                );

                return;

            }

            catch (userError) {

                console.log(
                    "USER LOGIN FAILED:",
                    userError.response?.data
                );

            }


            // =================================================
            // TRY ADMIN LOGIN
            // =================================================

            const response =
                await adminLogin(loginData);

            console.log(
                "ADMIN LOGIN SUCCESS:",
                response.data
            );


            // =========================
            // SAVE ADMIN LOGIN DATA
            // =========================

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "role",
                response.data.role
            );

            localStorage.setItem(
                "name",
                response.data.name
            );


            // =========================
            // ADMIN ID
            // =========================

            if (response.data.adminId) {

                localStorage.setItem(
                    "adminId",
                    response.data.adminId.toString()
                );

            }


            alert(
                response.data.message
            );


            // =========================
            // ADMIN DASHBOARD
            // =========================

            navigate(
                "/admin/dashboard"
            );

        }

        catch (error) {

            console.log(
                "LOGIN FAILED:",
                error.response?.data
            );

            const errorMessage =
                error.response?.data?.message;

            alert(
                errorMessage ||
                "Invalid Email or Password"
            );

        }

        finally {

            setLoading(false);

        }

    };


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="login-page">

            <div className="login-card">


                {/* =========================
                    TITLE
                ========================= */}

                <h2>
                    Welcome Back 👋
                </h2>


                <p>
                    Login to continue your StreamHub account
                </p>


                {/* =========================
                    LOGIN FORM
                ========================= */}

                <form onSubmit={handleSubmit}>


                    {/* =========================
                        EMAIL
                    ========================= */}

                    <div className="mb-3">

                        <label>
                            Email
                        </label>


                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter Email"
                            name="email"
                            value={loginData.email}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* =========================
                        PASSWORD
                    ========================= */}

                    <div className="mb-4">

                        <label>
                            Password
                        </label>


                        {/* PASSWORD BOX */}

                        <div
                            style={{
                                position: "relative",
                                width: "100%",
                                height: "62px"
                            }}
                        >

                            {/* PASSWORD INPUT */}

                            <input
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                className="form-control"
                                placeholder="Enter Password"
                                name="password"
                                value={loginData.password}
                                onChange={handleChange}
                                required

                                style={{
                                    width: "100%",
                                    height: "100%",
                                    paddingRight: "55px",
                                    boxSizing: "border-box"
                                }}
                            />


                            {/* SHOW / HIDE BUTTON */}

                            <button
                                type="button"

                                onClick={() =>
                                    setShowPassword(
                                        !showPassword
                                    )
                                }

                                style={{
                                    position: "absolute",
                                    right: "10px",
                                    top: "50%",
                                    transform: "translateY(-50%)",

                                    width: "38px",
                                    height: "38px",

                                    padding: "0",
                                    margin: "0",

                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",

                                    border: "none",
                                    outline: "none",

                                    background: "transparent",

                                    color: "#cbd5e1",

                                    fontSize: "20px",
                                    lineHeight: "1",

                                    cursor: "pointer",

                                    zIndex: 20,

                                    boxShadow: "none"
                                }}

                                aria-label={
                                    showPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                            >

                                {showPassword
                                    ? "🙈"
                                    : "👁️"
                                }

                            </button>

                        </div>

                    </div>


                    {/* =========================
                        LOGIN BUTTON
                    ========================= */}

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >

                        {loading
                            ? "Logging in..."
                            : "Login"
                        }

                    </button>

                </form>


                {/* =========================
                    FORGOT PASSWORD
                ========================= */}

                <div className="text-center mt-3">

                    <Link
                        to="/forgot-password"
                        className="forgot-link"
                    >
                        Forgot Password?
                    </Link>

                </div>


                {/* =========================
                    REGISTER
                ========================= */}

                <div className="text-center mt-3">

                    Don't have an account?{" "}

                    <Link
                        to="/register"
                    >
                        Register
                    </Link>

                </div>


            </div>

        </div>

    );

}


export default Login;