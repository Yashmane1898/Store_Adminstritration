import React, { useState } from "react";
import axios from "axios";

function AddUserForm({ onUserAdded }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [role, setRole] = useState("normal");
  const [newUserId, setNewUserId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/admin/users", {
        name,
        email,
        password,
        address,
        role,
      });

      alert("User Added!");
      if (onUserAdded) onUserAdded(res.data.user);

      
      if (res.data.user.role === "store_owner") {
        setNewUserId(res.data.user.id);
      } else {
        setNewUserId(null);
      }

      // Reset fields
      setName("");
      setEmail("");
      setPassword("");
      setAddress("");
      setRole("normal");
    } catch (err) {
      console.error(err);
      alert("Failed to add user: " + err.response?.data?.error);
    }
  };

  return (
    <div className="form-container">
      <h3>Add User</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="normal">Normal User</option>
          <option value="store_owner">Store Owner</option>
        </select>

        <button type="submit" className="btn-primary">
          Add User
        </button>
      </form>

      {newUserId && (
        <p className="owner-id">
          Store Owner ID: <b>{newUserId}</b> (Use this for assigning store)
        </p>
      )}
    </div>
  );
}

export default AddUserForm;
