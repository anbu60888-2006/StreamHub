import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

    return (

        <nav className="home-navbar">

            <div className="logo">
                <h2>🎬 StreamHub</h2>
            </div>

            <ul>

                <li>
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Home
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        About
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/login"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Login
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/register"
                        className={({ isActive }) =>
                            isActive
                                ? "register-btn active-register"
                                : "register-btn"
                        }
                    >
                        Register
                    </NavLink>
                </li>

            </ul>

        </nav>

    );

}

export default Navbar;