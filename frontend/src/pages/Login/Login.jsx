import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../services/api";

import { useAuth } from "../../context/AuthContext";

import "./Login.css";

function Login() {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const existingUser = JSON.parse(
            localStorage.getItem("foodrescue_user") || "null"
        );

        if (existingUser) {
            if (existingUser.role === "RESTAURANT") {
                navigate("/restaurant-dashboard", { replace: true });
            } else if (existingUser.role === "NGO") {
                navigate("/ngo-dashboard", { replace: true });
            } else {
                navigate("/", { replace: true });
            }
        }
    }, [navigate]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        const email = formData.email.trim();
        const password = formData.password;

        if (!email || !password.trim()) {
            setError("Please enter email and password.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        setLoading(true);

        try {
            const response = await API.post("/users/login", {
                email,
                password
            });

            const user = response.data;

            if (!user || !user.role) {
                setError("Invalid response from server.");
                return;
            }

            login(user);

            if (user.role === "RESTAURANT") {
    navigate("/restaurant-dashboard");
} else if (user.role === "NGO") {
    navigate("/ngo-dashboard");
} else if (user.role === "ADMIN") {
    navigate("/admin-dashboard");
}

        } catch (err) {

            const serverMessage = err.response?.data?.message;

            setError(
                serverMessage ||
                (typeof err.response?.data === "string"
                    ? err.response.data
                    : null) ||
                (err.response
                    ? "Invalid email or password."
                    : "Unable to connect to server. Please try again.")
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <h1>Welcome Back</h1>

                <p className="auth-subtitle">
                    Login to continue making a difference.
                </p>

                {error && (
                    <div className="auth-message auth-error">
                        {error}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>

                    <label>
                        Email Address

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Password

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <div className="auth-bottom">
                    Don't have an account?{" "}
                    <Link to="/register">Register</Link>
                </div>

            </div>
        </div>
    );
}

export default Login;