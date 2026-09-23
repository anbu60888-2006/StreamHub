import { useNavigate } from "react-router-dom";
import "./Hero.css";
import heroBg from "../../assets/hero-bg.jpg";

function Hero() {

    const navigate = useNavigate();

    return (

        <section
            className="hero"
            style={{
                backgroundImage: `url(${heroBg})`
            }}
        >

            <div className="overlay">

                <h1>
                    Unlimited
                    <br />
                    Entertainment Starts Here
                </h1>

                <p>
                    Watch Movies, TV Shows and Live Sports Anytime Anywhere.
                </p>

                <button
                    className="hero-btn"
                    onClick={() => navigate("/login")}
                >
                    Explore Plans →
                </button>

            </div>

        </section>

    );

}

export default Hero;