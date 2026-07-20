import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
    userLogin,
    adminLogin
} from "../../services/authService";

import "./Login.css";


function Login() {


    const navigate = useNavigate();


    const [loginData, setLoginData] = useState({

        email: "",

        password: ""

    });


    const [loading, setLoading] = useState(false);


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


            // =========================
            // TRY USER LOGIN
            // =========================


            try {


                const response =
                    await userLogin(loginData);


                console.log(

                    "USER LOGIN SUCCESS:",

                    response.data

                );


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


            // =========================
            // TRY ADMIN LOGIN
            // =========================


            const response =
                await adminLogin(loginData);


            console.log(

                "ADMIN LOGIN SUCCESS:",

                response.data

            );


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


            if (

                response.data.adminId

            ) {


                localStorage.setItem(

                    "adminId",

                    response.data.adminId.toString()

                );

            }


            alert(

                response.data.message

            );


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


    return (


        <div className="login-page">


            <div className="login-card">


                <h2>

                    Welcome Back 👋

                </h2>


                <p>

                    Login to continue your StreamHub account

                </p>


                <form

                    onSubmit={handleSubmit}

                >


                    {/* EMAIL */}


                    <div className="mb-3">


                        <label>

                            Email

                        </label>


                        <input

                            type="email"

                            className="form-control"

                            placeholder="Enter Email"

                            name="email"

                            value={

                                loginData.email

                            }

                            onChange={

                                handleChange

                            }

                            required

                        />


                    </div>


                    {/* PASSWORD */}


                    <div className="mb-4">


                        <label>

                            Password

                        </label>


                        <input

                            type="password"

                            className="form-control"

                            placeholder="Enter Password"

                            name="password"

                            value={

                                loginData.password

                            }

                            onChange={

                                handleChange

                            }

                            required

                        />


                    </div>


                    {/* LOGIN BUTTON */}


                    <button

                        type="submit"

                        className="btn btn-primary w-100"

                        disabled={

                            loading

                        }

                    >


                        {

                            loading

                                ?

                                "Logging in..."

                                :

                                "Login"

                        }


                    </button>


                </form>


                {/* FORGOT PASSWORD */}


                <div

                    className="text-center mt-3"

                >


                    <Link

                        to="/forgot-password"

                        className="forgot-link"

                    >

                        Forgot Password?

                    </Link>


                </div>


                {/* REGISTER */}


                <div

                    className="text-center mt-3"

                >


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