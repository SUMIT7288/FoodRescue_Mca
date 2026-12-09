import { useEffect, useState } from "react";
import API from "../../services/api";


import "./RestaurantDashboard.css";

function RestaurantDashboard() {
    const user = JSON.parse(
        localStorage.getItem("foodrescue_user") || "null"
    );

    const [donations, setDonations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalDonations: 0,
        availableDonations: 0,
        completedDonations: 0,
        totalRequests: 0
    });

    const [formData, setFormData] = useState({
        foodName: "",
        description: "",
        quantity: "",
        location: "",
        expiryDate: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const fetchDonations = async () => {
        try {
            const [donationsRes, statsRes] = await Promise.all([
                API.get(`/donations/restaurant/${user.id}`),
                API.get(`/donations/stats/restaurant/${user.id}`)
            ]);

            setDonations(donationsRes.data);
            setStats(statsRes.data);
        } catch (err) {
            console.error(err);
            setError("Unable to fetch donations.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user?.id) {
            fetchDonations();
        }
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            const donationData = {
                ...formData,
                restaurantId: user.id
            };

            const response = await API.post(
                "/donations",
                donationData
            );

            setMessage(
                typeof response.data === "string"
                    ? response.data
                    : "Donation added successfully!"
            );

            setFormData({
                foodName: "",
                description: "",
                quantity: "",
                location: "",
                expiryDate: ""
            });

            await fetchDonations();

        } catch (err) {
            console.error(err);
            setError("Failed to add donation.");
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this donation?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/donations/${id}`);

            setMessage("Donation deleted successfully!");
            await fetchDonations();

        } catch (err) {
            console.error(err);
            setError("Failed to delete donation.");
        }
    };

    if (!user || user.role !== "RESTAURANT") {
        return <h2>Access denied. Restaurant account required.</h2>;
    }

    return (
        <div className="restaurant-dashboard">

            <div className="dashboard-header">
                <div>
                    <span className="dashboard-tag">RESTAURANT PANEL</span>
                    <h1>Welcome, {user.name}</h1>
                    <p>Manage your food donations and help reduce food waste.</p>
                </div>
            </div>

            <div className="dashboard-stats">

                <div className="stat-card">
                    <span>Total Donations</span>
                    <h2>{stats.totalDonations}</h2>
                </div>

                <div className="stat-card">
                    <span>Available Donations</span>
                    <h2>{stats.availableDonations}</h2>
                </div>

                <div className="stat-card">
                    <span>Completed Donations</span>
                    <h2>{stats.completedDonations}</h2>
                </div>

                <div className="stat-card">
                    <span>Total Requests</span>
                    <h2>{stats.totalRequests}</h2>
                </div>

            </div>

            <div className="dashboard-main">

                <section className="dashboard-form-section">

                    <h2>Add Food Donation</h2>
                    <p>Share surplus food with people who need it.</p>

                    {message && (
                        <div className="dashboard-message success">
                            {message}
                        </div>
                    )}

                    {error && (
                        <div className="dashboard-message error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="donation-form">

                        <label>
                            Food Name
                            <input
                                name="foodName"
                                value={formData.foodName}
                                onChange={handleChange}
                                placeholder="e.g. Vegetable Rice"
                                required
                            />
                        </label>

                        <label>
                            Description
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe the food"
                                rows="3"
                            />
                        </label>

                        <label>
                            Quantity
                            <input
                                name="quantity"
                                value={formData.quantity}
                                onChange={handleChange}
                                placeholder="e.g. 20 meals"
                                required
                            />
                        </label>

                        <label>
                            Location
                            <input
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Enter pickup location"
                                required
                            />
                        </label>

                        <label>
                            Expiry Date
                            <input
                                type="date"
                                name="expiryDate"
                                value={formData.expiryDate}
                                onChange={handleChange}
                            />
                        </label>

                        <button type="submit" className="donation-submit">
                            Add Donation
                        </button>

                    </form>

                </section>

                <section className="my-donations-section">

                    <div className="donation-section-heading">
                        <h2>My Donations</h2>
                        <span>{donations.length} total</span>
                    </div>

                    {loading && <p>Loading donations...</p>}

                    {!loading && donations.length === 0 && (
                        <div className="empty-donations">
                            <h3>No donations yet</h3>
                            <p>Your donations will appear here.</p>
                        </div>
                    )}

                    {!loading && donations.length > 0 && (
                        <div className="my-donations-list">

                            {donations.map(donation => (
                                <div className="my-donation-card" key={donation.id}>

                                    <div className="my-donation-info">
                                        <h3>{donation.foodName}</h3>
                                        <p>{donation.description}</p>
                                        <span>
                                            {donation.quantity} • {donation.location}
                                        </span>
                                    </div>

                                    <div className="my-donation-actions">
                                        <span className={`status-badge ${donation.status?.toLowerCase()}`}>
                                            {donation.status}
                                        </span>

                                        <button
                                            onClick={() => handleDelete(donation.id)}
                                            className="delete-btn"
                                        >
                                            Delete
                                        </button>
                                    </div>

                                </div>
                            ))}

                        </div>
                    )}

                </section>

            </div>
        </div>
    );
}

export default RestaurantDashboard;