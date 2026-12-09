import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../services/api";


import "./Register.css";

function Register() {
    const navigate = useNavigate();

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

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "RESTAURANT"
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setError("");
        setMessage("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        const name = formData.name.trim();
        const email = formData.email.trim().toLowerCase();
        const password = formData.password;

        if (!name) {
            setError("Please enter your name.");
            return;
        }

        if (name.length < 3) {
            setError("Name must contain at least 3 characters.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        if (password.trim().length < 6) {
            setError("Password must contain at least 6 non-space characters.");
            return;
        }

        if (!["RESTAURANT", "NGO"].includes(formData.role)) {
            setError("Please select a valid account type.");
            return;
        }

        setLoading(true);

        try {
            const registrationData = {
                name,
                email,
                password,
                role: formData.role
            };

            const response = await API.post(
                "/users/register",
                registrationData
            );

            setMessage(
                typeof response.data === "string"
                    ? response.data
                    : "Registration successful!"
            );

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (err) {
            console.error("Registration error:", err);

            if (err.response?.status === 409) {
                setError("This email is already registered.");
            } else if (err.response?.data) {
                const data = err.response.data;

                setError(
                    typeof data === "string"
                        ? data
                        : data.message || "Registration failed."
                );
            } else if (err.request) {
                setError("Server is not responding. Please try again later.");
            } else {
                setError("Something went wrong. Please try again.");
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <h1>Create Account</h1>

                <p className="auth-subtitle">
                    Join FoodRescue and help reduce food waste.
                </p>

                {error && (
                    <div className="auth-message auth-error">
                        {error}
                    </div>
                )}

                {message && (
                    <div className="auth-message auth-success">
                        {message}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>

                    <label>
                        Full Name
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            maxLength={100}
                            required
                        />
                    </label>

                    <label>
                        Email Address
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            maxLength={150}
                            required
                        />
                    </label>

                    <label>
                        Password
                        <input
                            type="password"
                            name="password"
                            placeholder="Minimum 6 characters"
                            value={formData.password}
                            onChange={handleChange}
                            minLength={6}
                            required
                        />
                    </label>

                    <label>
                        Register As
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                        >
                            <option value="RESTAURANT">Restaurant</option>
                            <option value="NGO">NGO</option>
                        </select>
                    </label>

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                <div className="auth-bottom">
                    Already have an account? <Link to="/login">Login</Link>
                </div>

            </div>
        </div>
    );
}

export default Register;