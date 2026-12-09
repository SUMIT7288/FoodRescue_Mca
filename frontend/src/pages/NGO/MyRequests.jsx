import { useEffect, useState, useCallback } from "react";
import API from "../../services/api";
import "./MyRequests.css";

function MyRequests() {
    const user = JSON.parse(
        localStorage.getItem("foodrescue_user") || "null"
    );

    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        approved: 0,
        rejected: 0
    });

    const fetchRequests = useCallback(async () => {
        if (!user?.id || user.role !== "NGO") {
            setError("NGO login information not found.");
            setLoading(false);
            return;
        }

        try {
            setError("");

            const response = await API.get(
                `/requests/ngo/${user.id}`
            );

            const data = response.data || [];

            setRequests(data);

            const getCount = (status) =>
                data.filter(
                    r => r.status?.toUpperCase() === status
                ).length;

            setStats({
                total: data.length,
                pending: getCount("PENDING"),
                approved: getCount("APPROVED"),
                rejected: getCount("REJECTED")
            });

        } catch (err) {
            console.error(err);
            setError("Unable to load your requests.");
        } finally {
            setLoading(false);
        }
    }, [user?.id, user?.role]);

    useEffect(() => {
        fetchRequests();

        const interval = setInterval(fetchRequests, 10000);

        return () => clearInterval(interval);
    }, [fetchRequests]);

    if (!user || user.role !== "NGO") {
        return null;
    }

    return (
        <div className="my-requests">

            <div className="requests-heading">
                <div>
                    <h1>My Food Requests</h1>
                    <p>Track your food donation requests.</p>
                </div>

                <button
                    onClick={() => {
                        setLoading(true);
                        fetchRequests();
                    }}
                    disabled={loading}
                >
                    {loading ? "Loading..." : "Refresh"}
                </button>
            </div>

            <div className="request-stats">

                <div className="stat-card">
                    <h3>Total Requests</h3>
                    <p>{stats.total}</p>
                </div>

                <div className="stat-card">
                    <h3>Pending</h3>
                    <p>{stats.pending}</p>
                </div>

                <div className="stat-card">
                    <h3>Approved</h3>
                    <p>{stats.approved}</p>
                </div>

                <div className="stat-card">
                    <h3>Rejected</h3>
                    <p>{stats.rejected}</p>
                </div>

            </div>

            {error && (
                <p className="request-error">{error}</p>
            )}

            {loading ? (
                <p>Loading requests...</p>
            ) : requests.length === 0 && !error ? (
                <div className="empty-requests">
                    <h3>No requests yet</h3>
                    <p>Your submitted requests will appear here.</p>
                </div>
            ) : (
                <div className="requests-table-wrapper">

                    <table className="requests-table">

                        <thead>
                            <tr>
                                <th>Food Name</th>
                                <th>Quantity</th>
                                <th>Location</th>
                                <th>Restaurant</th>
                                <th>Email</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {requests.map((request) => (
                                <tr key={request.requestId}>
                                    <td>{request.foodName}</td>
                                    <td>{request.quantity}</td>
                                    <td>{request.location}</td>
                                    <td>{request.restaurantName}</td>
                                    <td>{request.restaurantEmail}</td>
                                    <td>
                                        <span
                                            className={`request-status ${
                                                request.status?.toLowerCase()
                                            }`}
                                        >
                                            {request.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>
            )}

        </div>
    );
}

export default MyRequests;