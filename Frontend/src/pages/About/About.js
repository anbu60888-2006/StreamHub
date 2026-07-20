import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./About.css";

function About() {

    return (

        <>

            <Navbar />

            <div className="about-page">

                <div className="about-card">

                    <h1>🎬 About StreamHub</h1>

                    <p>
                        StreamHub is an Online Subscription Management System
                        developed using ASP.NET Core Web API, React JS and MySQL.
                    </p>

                    <div className="about-grid">

                        <div className="about-box">

                            <h3>📺 Entertainment</h3>

                            <p>
                                Watch Movies, TV Shows and Live Sports
                                anytime and anywhere.
                            </p>

                        </div>

                        <div className="about-box">

                            <h3>💳 Easy Subscription</h3>

                            <p>
                                Subscribe to your favourite plans with
                                secure online payment.
                            </p>

                        </div>

                        <div className="about-box">

                            <h3>🔔 Notifications</h3>

                            <p>
                                Get instant updates about subscriptions,
                                payments and offers.
                            </p>

                        </div>

                        <div className="about-box">

                            <h3>⚡ Fast & Secure</h3>

                            <p>
                                Built with React, ASP.NET Core API
                                and MySQL Database.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

            <Footer />

        </>

    );

}

export default About;