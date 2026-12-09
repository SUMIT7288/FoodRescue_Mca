import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ allowedRole, children }) {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (user.role !== allowedRole) {
        if (user.role === "RESTAURANT") {
            return <Navigate to="/restaurant-dashboard" replace />;
        }

        if (user.role === "NGO") {
            return <Navigate to="/ngo-dashboard" replace />;
        }

        if (user.role === "ADMIN") {
            return <Navigate to="/admin-dashboard" replace />;
        }

        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;