import "./DashboardCard.css";

function DashboardCard({ title, value, icon, color }) {
    return (
        <div className="dashboard-card">

            <div
                className="card-icon"
                style={{ background: color }}
            >
                {icon}
            </div>

            <div className="card-details">

                <h5>{title}</h5>

                <h2>{value}</h2>

            </div>

        </div>
    );
}

export default DashboardCard;