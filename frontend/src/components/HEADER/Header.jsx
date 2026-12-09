import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Header.css";

function Header() {

    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    const dashboardPath = user
        ? user.role === "RESTAURANT"
            ? "/restaurant-dashboard"
            : user.role === "NGO"
                ? "/ngo-dashboard"
                : user.role === "ADMIN"
                    ? "/admin-dashboard"
                    : "/"
        : "/login";

    return (
        <header className="header">
            <div className="header-container">

                <Link to="/" className="logo">
                    FoodRescue <span>♻</span>
                </Link>

                <nav className="nav-links">

                    <Link to="/">Home</Link>

                    {user ? (
                        <>
                            <Link to={dashboardPath}>
                                {user.role === "ADMIN"
                                    ? "Admin Dashboard"
                                    : "Dashboard"}
                            </Link>

                            {user.role === "RESTAURANT" && (
                                <Link to="/restaurant-requests">
                                    Food Requests
                                </Link>
                            )}

                            {user.role === "NGO" && (
                                <Link to="/my-requests">
                                    My Requests
                                </Link>
                            )}

                            <span className="nav-user">
                                Hi, {user.name}
                            </span>

                            <button
                                className="logout-btn"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="login-link">
                                Login
                            </Link>

                            <Link to="/register" className="join-btn">
                                Join Us
                            </Link>
                        </>
                    )}

                </nav>

            </div>
        </header>
    );
}

export default Header;