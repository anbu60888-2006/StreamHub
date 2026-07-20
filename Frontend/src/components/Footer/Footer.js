import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-section">

                    <h2>🎬 StreamHub</h2>

                    <p>
                        Unlimited Movies, TV Shows and Live Sports
                        Anytime Anywhere.
                    </p>

                </div>

                <div className="footer-section">

                    <h3>Quick Links</h3>

                    <div className="quick-links">

                        <Link to="/">🏠 Home</Link>

                        <Link to="/about">ℹ️ About</Link>

                        <Link to="/login">🔐 Login</Link>

                        <Link to="/register">📝 Register</Link>

                    </div>

                </div>

                <div className="footer-section">

                    <h3>Contact</h3>

                    <p><strong>Name:</strong> Anbuselvan S</p>

                    <p><strong>Email:</strong> anbu60888@gmail.com</p>

                    <p><strong>Phone:</strong> +91 6383188821</p>

                    <p><strong>Location:</strong> Tamil Nadu, India</p>

                </div>

            </div>

            <div className="footer-bottom">

                © 2026 StreamHub | Developed by <strong>Anbuselvan S</strong>

            </div>

        </footer>
    );
}

export default Footer;