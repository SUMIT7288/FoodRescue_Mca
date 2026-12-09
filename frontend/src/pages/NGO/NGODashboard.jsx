import { useEffect, useState } from "react";
import API from "../../services/api";


import "./NGODashboard.css";

function NGODashboard() {
  const user = JSON.parse(localStorage.getItem("foodrescue_user") || "null");

  const [donations, setDonations] = useState([]);
  const [requestedIds, setRequestedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [stats, setStats] = useState({
    totalRequests: 0,
    pendingRequests: 0,
    approvedRequests: 0,
    completedRequests: 0,
  });

  const fetchData = async () => {
    if (!user?.id) return;

    setLoading(true);

    try {
      const [donationsRes, requestsRes, statsRes] = await Promise.all([
        API.get("/donations"),
        API.get(`/requests/ngo/${user.id}`),
        API.get(`/requests/stats/ngo/${user.id}`),
      ]);

      const availableDonations = donationsRes.data.filter(
        (donation) => donation.status === "AVAILABLE",
      );

      const existingRequestedIds = requestsRes.data.map(
        (req) => req.donationId || req.donation?.id,
      );

      setDonations(availableDonations);
      setRequestedIds(existingRequestedIds);
      setStats(statsRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      setMessage("Unable to load donations or statistics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchData();
    }
  }, []);

  const handleRequest = async (donationId) => {
    if (requestedIds.includes(donationId)) return;

    setRequestedIds((prev) => [...prev, donationId]);
    setMessage("");

    try {
      await API.post("/requests", {
        donationId: donationId,
        ngoId: user.id,
      });

      setMessage("Food request submitted successfully!");

      await fetchData();
    } catch (error) {
      console.error("Request error:", error);

      setRequestedIds((prev) => prev.filter((id) => id !== donationId));

      setMessage(
        error.response?.data?.message ||
          "Unable to submit request. Please try again.",
      );
    }
  };

  if (!user || user.role !== "NGO") {
    return null;
  }

  return (
    <div className="ngo-dashboard">
      <div className="ngo-welcome">
        <div>
          <h1>Welcome, {user.name}!</h1>
          <p>Find available food donations and help reduce food waste.</p>
        </div>

        <button onClick={fetchData}>Refresh Donations</button>
      </div>

      <div className="ngo-stats">
        <div className="ngo-stat-card">
          <h2>{donations.length}</h2>
          <p>Available Donations</p>
        </div>

        <div className="ngo-stat-card">
          <h2>{stats.totalRequests}</h2>
          <p>Total Requests</p>
        </div>

        <div className="ngo-stat-card">
          <h2>{stats.pendingRequests}</h2>
          <p>Pending Requests</p>
        </div>

        <div className="ngo-stat-card">
          <h2>{stats.approvedRequests}</h2>
          <p>Approved Requests</p>
        </div>

        <div className="ngo-stat-card">
          <h2>{stats.completedRequests}</h2>
          <p>Completed Requests</p>
        </div>
      </div>

      <div className="ngo-section-heading">
        <h2>Available Food Donations</h2>
        <p>Choose food donations that your NGO needs.</p>
      </div>

      {message && <div className="ngo-message">{message}</div>}

      {loading ? (
        <p className="ngo-info">Loading donations...</p>
      ) : donations.length === 0 ? (
        <p className="ngo-info">No available donations right now.</p>
      ) : (
        <div className="ngo-donation-grid">
          {donations.map((donation) => {
            const isRequested = requestedIds.includes(donation.id);

            return (
              <div className="ngo-donation-card" key={donation.id}>
                <span className="ngo-status">{donation.status}</span>

                <h3>{donation.foodName}</h3>

                <p>{donation.description}</p>

                <div className="ngo-donation-details">
                  <p>
                    <strong>Quantity:</strong> {donation.quantity}{" "}
                    {donation.unit}
                  </p>

                  <p>
                    <strong>Location:</strong> {donation.location}
                  </p>

                  <p>
                    <strong>Expiry:</strong> {donation.expiryDate}
                  </p>
                </div>

                <button
                  onClick={() => handleRequest(donation.id)}
                  disabled={isRequested}
                >
                  {isRequested ? "Requested" : "Request Food"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default NGODashboard;