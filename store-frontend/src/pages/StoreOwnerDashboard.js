import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/StoreOwnerDashboard.css";

const StoreOwnerDashboard = () => {
  const [store, setStore] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [passwordData, setPasswordData] = useState({ oldPassword: "", newPassword: "" });
  const storeOwnerId = 1; // TODO: replace with dynamic logged-in user ID

  // Fetch dashboard data
  useEffect(() => {
    fetchStoreData();
  }, []);

  const fetchStoreData = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/storeowner/${storeOwnerId}/dashboard`);
      setStore(res.data.store);
      setRatings(res.data.ratings);
    } catch (err) {
      console.error("Error fetching store data:", err.response?.data || err.message);
    }
  };

  // Update password
  const handlePasswordUpdate = async () => {
    if (!passwordData.oldPassword || !passwordData.newPassword) {
      alert("Please fill both fields");
      return;
    }

    try {
      const res = await axios.put(
        `http://localhost:5000/api/storeowner/${storeOwnerId}/update-password`,
        passwordData
      );
      alert(res.data.message);
      setPasswordData({ oldPassword: "", newPassword: "" });
    } catch (err) {
      console.error("Error updating password:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Failed to update password");
    }
  };

  return (
    <div className="storeowner-dashboard">
      <header className="navbar">
        <h2>Store Owner Dashboard</h2>
        <button
          className="logout-btn"
          onClick={() => (window.location.href = "/login")}
        >
          Logout
        </button>
      </header>

      {/* Store Info */}
      {store && (
        <div className="store-info">
          <h3>{store.name}</h3>
          <p>Address: {store.address}</p>
          <p>Average Rating: {store.averageRating?.toFixed(2) || "N/A"}</p>
        </div>
      )}

      {/* Ratings List */}
      <div className="ratings-list">
        <h3>Users Who Rated Your Store</h3>
        {ratings.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>User Name</th>
                <th>Email</th>
                <th>Rating</th>
                <th>Comment</th>
              </tr>
            </thead>
            <tbody>
              {ratings.map((r) => (
                <tr key={r.id}>
                  <td>{r.userName}</td>
                  <td>{r.userEmail}</td>
                  <td>{r.score}</td>
                  <td>{r.comment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No ratings submitted yet.</p>
        )}
      </div>

      {/* Update Password */}
      <div className="update-password">
        <h3>Update Password</h3>
        <input
          type="password"
          placeholder="Old Password"
          value={passwordData.oldPassword}
          onChange={(e) => setPasswordData({ ...passwordData, oldPassword: e.target.value })}
        />
        <input
          type="password"
          placeholder="New Password"
          value={passwordData.newPassword}
          onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
        />
        <button className="apply-btn" onClick={handlePasswordUpdate}>
          Update Password
        </button>
      </div>
    </div>
  );
};

export default StoreOwnerDashboard;
