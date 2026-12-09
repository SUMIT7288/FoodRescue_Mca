import { useEffect, useState, useCallback } from "react";
import API from "../../services/api";


import "./RestaurantRequests.css";

function RestaurantRequests() {
  const user = JSON.parse(localStorage.getItem("foodrescue_user") || "null");

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchRequests = useCallback(async () => {
    if (!user?.id || user.role !== "RESTAURANT") {
      setError("Restaurant login information not found.");
      setLoading(false);
      return;
    }

    try {
      setError("");

      const response = await API.get(`/requests/restaurant/${user.id}`);

      setRequests(response.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load requests.");
    } finally {
      setLoading(false);
    }
  }, [user?.id, user?.role]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const updateStatus = async (requestId, status) => {
    try {
      setUpdatingId(requestId);
      setMessage("");
      setError("");

      if (status === "APPROVED") {
        await API.put(`/requests/${requestId}/approve`);
      } else {
        await API.put(`/requests/${requestId}/reject`);
      }

      setMessage(`Request ${status.toLowerCase()} successfully!`);

      await fetchRequests();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Unable to update request.");
    } finally {
      setUpdatingId(null);
    }
  };

  const completeRequest = async (requestId) => {
    try {
      setUpdatingId(requestId);
      setMessage("");
      setError("");

      await API.put(`/requests/${requestId}/complete`);

      setMessage("Donation completed successfully!");

      await fetchRequests();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Unable to complete donation.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (!user || user.role !== "RESTAURANT") {
    return null;
  }

  return (
    <div className="restaurant-requests">
      <div className="restaurant-requests-heading">
        <div>
          <h1>Food Requests</h1>
          <p>Manage requests received from NGOs.</p>
        </div>

        <button
          onClick={() => {
            setLoading(true);
            fetchRequests();
          }}
          disabled={loading || updatingId !== null}
        >
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {message && <p className="restaurant-request-message">{message}</p>}

      {error && <p className="request-error">{error}</p>}

      {loading ? (
        <p>Loading requests...</p>
      ) : requests.length === 0 && !error ? (
        <div className="restaurant-empty">
          <h3>No requests received</h3>
          <p>NGO requests will appear here.</p>
        </div>
      ) : (
        <div className="restaurant-request-grid">
          {requests.map((request) => (
            <div className="restaurant-request-card" key={request.requestId}>
              <span
                className={`restaurant-request-status ${request.status.toLowerCase()}`}
              >
                {request.status}
              </span>

              <h3>{request.foodName}</h3>

              <p>
                <strong>NGO:</strong> {request.ngoName}
              </p>

              <p>
                <strong>NGO Email:</strong> {request.ngoEmail}
              </p>

              <p>
                <strong>Quantity:</strong> {request.quantity}
              </p>

              <p>
                <strong>Location:</strong> {request.location}
              </p>

              <p>
                <strong>Request ID:</strong> {request.requestId}
              </p>

              {request.status === "PENDING" && (
                <div className="restaurant-request-actions">
                  <button
                    className="approve-btn"
                    disabled={updatingId !== null}
                    onClick={() => updateStatus(request.requestId, "APPROVED")}
                  >
                    {updatingId === request.requestId
                      ? "Updating..."
                      : "Approve"}
                  </button>

                  <button
                    className="reject-btn"
                    disabled={updatingId !== null}
                    onClick={() => updateStatus(request.requestId, "REJECTED")}
                  >
                    {updatingId === request.requestId
                      ? "Updating..."
                      : "Reject"}
                  </button>
                </div>
              )}

              {request.status === "APPROVED" && (
                <div className="restaurant-request-actions">
                  <button
                    className="complete-btn"
                    disabled={updatingId !== null}
                    onClick={() => completeRequest(request.requestId)}
                  >
                    {updatingId === request.requestId
                      ? "Completing..."
                      : "Mark as Completed"}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RestaurantRequests;