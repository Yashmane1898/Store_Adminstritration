import React from "react";
import { Link } from "react-router-dom";
import "../styles/HomePage.css";  

function Homepage() {
  return (
    <div className="homepage">
      <header className="header">
        <h1 className="title">⭐ Store Rating Platform ⭐</h1>
        <p className="subtitle">Rate, Review & Discover the Best Stores</p>
      </header>

      <nav className="navbar">
        <Link to="/signin" className="btn">Sign In</Link>
        <Link to="/signup" className="btn btn-outline">Sign Up</Link>
      </nav>

      <section className="about">
        <h2>About Us</h2>
        <p>
          Welcome to <b>Store Rating Platform</b>, your one-stop solution to find 
          the best-rated stores around you. Join us to rate, review, and help 
          others discover quality places.
        </p>
      </section>
    </div>
  );
}

export default Homepage;
