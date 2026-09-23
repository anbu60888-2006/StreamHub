import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div
            style={{
                display:"flex",
                flexDirection:"column",
                justifyContent:"center",
                alignItems:"center",
                height:"100vh"
            }}
        >
            <h1>404</h1>
            <h3>Page Not Found</h3>

            <Link to="/">
                Go Home
            </Link>
        </div>
    );
}

export default NotFound;