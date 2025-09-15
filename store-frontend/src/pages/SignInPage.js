import React, { useState } from "react";
import { useNavigate } from "react-router-dom";   // ⬅️ Add this
import "../styles/Auth.css";

function SignInPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();   // ⬅️ Initialize

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let tempErrors = {};

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Invalid email address.";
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
      console.log("Sign In Data:", formData);

      // Dummy role for now (later from backend)
      const role = "user"; // try: "admin" / "store-owner"

      if (role === "admin") {
        navigate("/admin-dashboard");
      } else if (role === "store-owner") {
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
      <h2>Sign In</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}

export default SignInPage;
