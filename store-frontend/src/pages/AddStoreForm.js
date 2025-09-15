import React, { useState } from "react";
import axios from "axios";

function AddStoreForm({ onStoreAdded }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [ownerId, setOwnerId] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/admin/stores", {
        name,
        email,
        address,
        ownerId: ownerId || null,
      });

      alert("Store Added!");
      if (onStoreAdded) onStoreAdded(res.data.store);

      // Reset
      setName("");
      setEmail("");
      setAddress("");
      setOwnerId("");
    } catch (err) {
      console.error(err);
      alert("Failed to add store: " + err.response?.data?.error);
    }
  };

  return (
    <div className="form-container">
      <h3>Add Store</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Store Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Store Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Owner ID (only for store_owner)"
          value={ownerId}
          onChange={(e) => setOwnerId(e.target.value)}
        />

        <button type="submit" className="btn-success">
          Add Store
        </button>
      </form>
    </div>
  );
}

export default AddStoreForm;
