import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/UserDashboard.css";

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: "", address: "" });
  const [ratingData, setRatingData] = useState({ score: "", comment: "" });
  const [selectedStore, setSelectedStore] = useState(null);
  const userId = 1; // TODO: replace with dynamic logged-in user ID

  // Fetch stores
  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/user/stores", {
        params: filters,
      });
      setStores(res.data);
    } catch (err) {
      console.error("Error fetching stores:", err);
    }
  };

  const handleSearch = () => fetchStores();
  const handleReset = () => {
    setFilters({ name: "", address: "" });
    fetchStores();
  };

  // Open rating form, pre-fill if user already rated
  const handleRate = (store) => {
    setSelectedStore(store.id);
    const userRating = store.userRating || { score: "", comment: "" };
    setRatingData({ score: userRating.score, comment: userRating.comment });
  };

  const submitRating = async () => {
    try {
      await axios.post(
        `http://localhost:5000/api/user/stores/${selectedStore}/rate`,
        {
          score: ratingData.score,
          comment: ratingData.comment,
          userId,
        }
      );
      alert("Rating submitted!");
      setRatingData({ score: "", comment: "" });
      setSelectedStore(null);
      fetchStores();
    } catch (err) {
      console.error("Error submitting rating:", err);
    }
  };

  return (
    <div className="user-dashboard">
      <header className="navbar">
        <h2>Normal User Dashboard</h2>
        <button
          className="logout-btn"
          onClick={() => (window.location.href = "/login")}
        >
          Logout
        </button>
      </header>

      {/* Search Section */}
      <div className="filter-section">
        <h3>Search Stores</h3>
        <input
          type="text"
          placeholder="Search by Store Name"
          value={filters.name}
          onChange={(e) => setFilters({ ...filters, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Search by Address"
          value={filters.address}
          onChange={(e) => setFilters({ ...filters, address: e.target.value })}
        />
        <button className="apply-btn" onClick={handleSearch}>
          Search
        </button>
        <button className="reset-btn" onClick={handleReset}>
          Reset
        </button>
      </div>

      {/* Stores List */}
      <div className="list-section">
        <h3>Available Stores</h3>
        <table>
          <thead>
            <tr>
              <th>Store Name</th>
              <th>Address</th>
              <th>Overall Rating</th>
              <th>Your Rating</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {stores.length > 0 ? (
              stores.map((store) => (
                <tr key={store.id}>
                  <td>{store.name}</td>
                  <td>{store.address}</td>
                  <td>{store.overallRating || "N/A"}</td>
                  <td>{store.userRating?.score || "Not Rated"}</td>
                  <td>
                    <button className="rate-btn" onClick={() => handleRate(store)}>
                      {store.userRating ? "Edit Rating" : "Rate"}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No stores found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Rating Form */}
      {selectedStore && (
        <div className="rating-form">
          <h3>Rate Store #{selectedStore}</h3>
          <input
            type="number"
            min="1"
            max="5"
            placeholder="Score (1-5)"
            value={ratingData.score}
            onChange={(e) =>
              setRatingData({ ...ratingData, score: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Comment"
            value={ratingData.comment}
            onChange={(e) =>
              setRatingData({ ...ratingData, comment: e.target.value })
            }
          />
          <button className="apply-btn" onClick={submitRating}>
            Submit
          </button>
          <button className="reset-btn" onClick={() => setSelectedStore(null)}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
