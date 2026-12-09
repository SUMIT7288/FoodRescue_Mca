import { useEffect, useState } from "react";
import API from "../../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalDonations: 0,
    pendingRequests: 0,
    completedDonations: 0,
  });

  const [users, setUsers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);

  const [userSearch, setUserSearch] = useState("");
  const [donationSearch, setDonationSearch] = useState("");
  const [requestSearch, setRequestSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const fetchAdminData = async () => {
      setLoading(true);
      setError("");

      try {
        const [
          statsResponse,
          usersResponse,
          donationsResponse,
          requestsResponse,
        ] = await Promise.all([
          API.get("/admin/stats"),
          API.get("/admin/users"),
          API.get("/admin/donations"),
          API.get("/admin/requests"),
        ]);

        setStats(statsResponse.data);
        setUsers(usersResponse.data);
        setDonations(donationsResponse.data);
        setRequests(requestsResponse.data);
      } catch (error) {
        console.error(error);
        setError("Unable to load admin data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [refreshKey]);

  // Search Users

  const filteredUsers = users.filter((user) => {
    const search = userSearch.toLowerCase();

    return (
      String(user.name || "")
        .toLowerCase()
        .includes(search) ||
      String(user.email || "")
        .toLowerCase()
        .includes(search) ||
      String(user.role || "")
        .toLowerCase()
        .includes(search)
    );
  });

  // Search Donations

  const filteredDonations = donations.filter((donation) => {
    const search = donationSearch.toLowerCase();

    return (
      String(donation.food_name || "")
        .toLowerCase()
        .includes(search) ||
      String(donation.restaurant_name || "")
        .toLowerCase()
        .includes(search) ||
      String(donation.location || "")
        .toLowerCase()
        .includes(search) ||
      String(donation.status || "")
        .toLowerCase()
        .includes(search)
    );
  });

  // Search Requests

  const filteredRequests = requests.filter((request) => {
    const search = requestSearch.toLowerCase();

    return (
      String(request.food_name || "")
        .toLowerCase()
        .includes(search) ||
      String(request.ngo_name || "")
        .toLowerCase()
        .includes(search) ||
      String(request.status || "")
        .toLowerCase()
        .includes(search)
    );
  });

  const handleRefresh = () => {
    setRefreshKey((previous) => previous + 1);
  };

  return (
    <div className="admin-dashboard">
      {/* Heading */}

      <div className="admin-heading admin-heading-actions">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage and monitor FoodRescue activities.</p>
        </div>

        <button
          className="refresh-btn"
          onClick={handleRefresh}
          disabled={loading}
        >
          {loading ? "Refreshing..." : "↻ Refresh"}
        </button>
      </div>

      {error && <p className="admin-error">{error}</p>}

      {/* Statistics */}

      <div className="admin-stats">
        <div className="admin-card">
          <h3>Total Users</h3>
          <h2>{loading ? "..." : stats.totalUsers}</h2>
          <p>Registered users</p>
        </div>

        <div className="admin-card">
          <h3>Total Donations</h3>
          <h2>{loading ? "..." : stats.totalDonations}</h2>
          <p>Food donations posted</p>
        </div>

        <div className="admin-card">
          <h3>Pending Requests</h3>
          <h2>{loading ? "..." : stats.pendingRequests}</h2>
          <p>Requests awaiting approval</p>
        </div>

        <div className="admin-card">
          <h3>Completed Donations</h3>
          <h2>{loading ? "..." : stats.completedDonations}</h2>
          <p>Successfully completed</p>
        </div>
      </div>

      {/* Admin Controls */}

      <div className="admin-section">
        <h2>Admin Controls</h2>

        <div className="admin-actions">
          <a href="#users-section" className="admin-action-card">
            <h3>Manage Users</h3>
            <p>View registered restaurants and NGOs.</p>
            <span>View Users →</span>
          </a>

          <a href="#donations-section" className="admin-action-card">
            <h3>Manage Donations</h3>
            <p>Monitor all food donations.</p>
            <span>View Donations →</span>
          </a>

          <a href="#requests-section" className="admin-action-card">
            <h3>Manage Requests</h3>
            <p>Monitor all NGO food requests.</p>
            <span>View Requests →</span>
          </a>
        </div>
      </div>

      {/* Users */}

      <div className="admin-section" id="users-section">
        <div className="users-heading">
          <div>
            <h2>Manage Users</h2>
            <p>View all registered restaurants and NGOs.</p>
          </div>

          <span className="users-count">{filteredUsers.length} Users</span>
        </div>

        <input
          type="text"
          className="admin-search"
          placeholder="Search by name, email or role..."
          value={userSearch}
          onChange={(e) => setUserSearch(e.target.value)}
        />

        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4" className="table-message">
                    Loading users...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="table-message">
                    No matching users found.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span
                        className={`user-role ${String(user.role).toLowerCase()}`}
                      >
                        {user.role}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Donations */}

      <div className="admin-section" id="donations-section">
        <div className="users-heading">
          <div>
            <h2>Manage Donations</h2>
            <p>View all food donations posted by restaurants.</p>
          </div>

          <span className="users-count">
            {filteredDonations.length} Donations
          </span>
        </div>

        <input
          type="text"
          className="admin-search"
          placeholder="Search by food, restaurant, location or status..."
          value={donationSearch}
          onChange={(e) => setDonationSearch(e.target.value)}
        />

        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Food Name</th>
                <th>Restaurant</th>
                <th>Quantity</th>
                <th>Location</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="table-message">
                    Loading donations...
                  </td>
                </tr>
              ) : filteredDonations.length === 0 ? (
                <tr>
                  <td colSpan="6" className="table-message">
                    No matching donations found.
                  </td>
                </tr>
              ) : (
                filteredDonations.map((donation) => (
                  <tr key={donation.id}>
                    <td>{donation.id}</td>
                    <td>{donation.food_name}</td>
                    <td>{donation.restaurant_name}</td>
                    <td>{donation.quantity}</td>
                    <td>{donation.location}</td>
                    <td>
                      <span
                        className={`donation-status ${String(donation.status).toLowerCase()}`}
                      >
                        {donation.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Requests */}

      <div className="admin-section" id="requests-section">
        <div className="users-heading">
          <div>
            <h2>Manage Requests</h2>
            <p>View all food requests submitted by NGOs.</p>
          </div>

          <span className="users-count">
            {filteredRequests.length} Requests
          </span>
        </div>

        <input
          type="text"
          className="admin-search"
          placeholder="Search by food, NGO name or status..."
          value={requestSearch}
          onChange={(e) => setRequestSearch(e.target.value)}
        />

        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Donation ID</th>
                <th>Food Name</th>
                <th>NGO Name</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="table-message">
                    Loading requests...
                  </td>
                </tr>
              ) : filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan="5" className="table-message">
                    No matching requests found.
                  </td>
                </tr>
              ) : (
                filteredRequests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.id}</td>
                    <td>{request.donation_id}</td>
                    <td>{request.food_name}</td>
                    <td>{request.ngo_name}</td>
                    <td>
                      <span
                        className={`donation-status ${String(request.status).toLowerCase()}`}
                      >
                        {request.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
