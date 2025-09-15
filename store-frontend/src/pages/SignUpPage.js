import React, { useState } from "react";
import { useNavigate } from "react-router-dom";   
import "../styles/Auth.css";

function SignUpPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    role: "user",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();   // ⬅️ Initialize

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let tempErrors = {};

    if (formData.name.length < 20 || formData.name.length > 60) {
      tempErrors.name = "Name must be between 20 and 60 characters.";
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Invalid email address.";
    }
    if (formData.address.length > 400) {
      tempErrors.address = "Address must be less than 400 characters.";
    }
    if (
      formData.password.length < 8 ||
      formData.password.length > 16 ||
      !/[A-Z]/.test(formData.password) ||
      !/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)
    ) {
      tempErrors.password =
        "Password must be 8-16 chars, include 1 uppercase & 1 special char.";
    }

    return tempErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      console.log("Sign Up Data:", formData);

      // Dummy routing by role
      if (formData.role === "admin") {
        navigate("/admin-dashboard");
      } else if (formData.role === "store-owner") {
        navigate("/owner-dashboard");
      } else {
        navigate("/user-dashboard");
      }
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div className="auth-container">
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        />
        {errors.address && <p className="error">{errors.address}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <select name="role" value={formData.role} onChange={handleChange}>
          <option value="user">Normal User</option>
          <option value="store-owner">Store Owner</option>
          <option value="admin">System Admin</option>
        </select>

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default SignUpPage;
