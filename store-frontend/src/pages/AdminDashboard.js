import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AddUserForm from "./AddUserForm";
import AddStoreForm from "./AddStoreForm";
import "../styles/AdminDashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  const navigate = useNavigate();

  // User Filters
  const [userFilters, setUserFilters] = useState({
    name: "",
    email: "",
    address: "",
    role: "",
  });

  // Store Filters
  const [storeFilters, setStoreFilters] = useState({
    name: "",
    email: "",
    address: "",
    ownerId: "",
  });

  // Fetch Stats
  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/stats");
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch Users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/users", {
        params: userFilters,
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch Stores
  const fetchStores = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/stores", {
        params: storeFilters,
      });
      setStores(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchStores();
  }, []);

  // Apply filters
  const applyUserFilters = () => fetchUsers();
  const applyStoreFilters = () => fetchStores();

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/signin"); // redirect to login page
  };

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card users">
          <h2>{stats.users}</h2>
          <p>Total Users</p>
        </div>
        <div className="stat-card stores">
          <h2>{stats.stores}</h2>
          <p>Total Stores</p>
        </div>
        <div className="stat-card ratings">
          <h2>{stats.ratings}</h2>
          <p>Total Ratings</p>
        </div>
      </div>

      {/* Forms */}
      <div className="form-grid">
        <div className="form-container">
          <h3>Add User</h3>
          <AddUserForm refreshUsers={fetchUsers} refreshStats={fetchStats} />
        </div>
        <div className="form-container">
          <h3>Add Store</h3>
          <AddStoreForm refreshStores={fetchStores} refreshStats={fetchStats} />
        </div>
      </div>

      {/* User Filter Section */}
      <div className="filter-section">
        <h3>Filter Users</h3>
        <input
          type="text"
          placeholder="Name"
          value={userFilters.name}
          onChange={(e) =>
            setUserFilters({ ...userFilters, name: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Email"
          value={userFilters.email}
          onChange={(e) =>
            setUserFilters({ ...userFilters, email: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Address"
          value={userFilters.address}
          onChange={(e) =>
            setUserFilters({ ...userFilters, address: e.target.value })
          }
        />
        <select
          value={userFilters.role}
          onChange={(e) =>
            setUserFilters({ ...userFilters, role: e.target.value })
          }
        >
          <option value="">All Roles</option>
          <option value="normal">Normal</option>
          <option value="store_owner">Store Owner</option>
        </select>
        <button className="apply-btn" onClick={applyUserFilters}>
          Apply
        </button>
      </div>

      {/* Users List */}
      <div className="list-section">
        <h3>Users</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.address}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No users found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Store Filter Section */}
      <div className="filter-section">
        <h3>Filter Stores</h3>
        <input
          type="text"
          placeholder="Store Name"
          value={storeFilters.name}
          onChange={(e) =>
            setStoreFilters({ ...storeFilters, name: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Email"
          value={storeFilters.email}
          onChange={(e) =>
            setStoreFilters({ ...storeFilters, email: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Address"
          value={storeFilters.address}
          onChange={(e) =>
            setStoreFilters({ ...storeFilters, address: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Owner ID"
          value={storeFilters.ownerId}
          onChange={(e) =>
            setStoreFilters({ ...storeFilters, ownerId: e.target.value })
          }
        />
        <button className="apply-btn" onClick={applyStoreFilters}>
          Apply
        </button>
      </div>

      {/* Stores List */}
      <div className="list-section">
        <h3>Stores</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Store Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Owner ID</th>
              <th>Ratings Count</th>
              <th>Avg Rating</th>
            </tr>
          </thead>
          <tbody>
            {stores.length > 0 ? (
              stores.map((store) => (
                <tr key={store.id}>
                  <td>{store.id}</td>
                  <td>{store.name}</td>
                  <td>{store.email}</td>
                  <td>{store.address}</td>
                  <td>{store.ownerId}</td>
                  <td>{store.ratingsCount}</td>
                  <td>{store.averageRating || "N/A"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">No stores found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
