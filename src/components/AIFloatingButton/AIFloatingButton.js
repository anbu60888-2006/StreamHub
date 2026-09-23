import { FaRobot } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import "./AIFloatingButton.css";

function AIFloatingButton() {

    const navigate = useNavigate();
    const location = useLocation();

    // AI page-la button show aaga vendam
    if (location.pathname === "/user/ai-recommendation") {
        return null;
    }

    const handleClick = () => {
        navigate("/user/ai-recommendation");
    };

    return (
        <button
            className="ai-floating-button"
            onClick={handleClick}
            title="AI Plan Advisor"
        >
            <FaRobot />

            <span>
                AI Plan Advisor
            </span>
        </button>
    );
}

export default AIFloatingButton;