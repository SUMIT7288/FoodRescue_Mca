import { useNavigate, Navigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("foodrescue_user") || "null"
    );

    const handleLogout = () => {
        localStorage.removeItem("foodrescue_user");
        navigate("/login");
    };

    if (!user) {
    return <Navigate to="/login" replace />;
    }

    return (
        <div style={{ padding: "50px", textAlign: "center" }}>

            <h1>Welcome, {user.name}!</h1>

            <p>Your role: {user.role}</p>

            <h2>
                {user.role === "RESTAURANT"
                    ? "Restaurant Dashboard"
                    : "NGO Dashboard"}
            </h2>

            <p>Dashboard functionality will be added in upcoming steps.</p>

            <button
                onClick={handleLogout}
                style={{
                    padding: "12px 25px",
                    marginTop: "20px",
                    background: "#34245c",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer"
                }}
            >
                Logout
            </button>

        </div>
    );
}

export default Dashboard;