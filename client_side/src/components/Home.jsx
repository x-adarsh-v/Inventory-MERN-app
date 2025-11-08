import React from "react";
import { useNavigate } from "react-router-dom";
// import "./Home.css"; // we'll create this next
import "../assets/css/Home.css"

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="overlay">
        <div className="home-content">
          <h1>Smart Inventory Management</h1>
          <p>
            Streamline your product management, track suppliers, monitor stock levels,
            and manage customers — all in one powerful platform.
          </p>
          <div className="home-buttons">
            <button onClick={() => navigate("/login")}>Login</button>
            <button onClick={() => navigate("/signup")}>Signup</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
