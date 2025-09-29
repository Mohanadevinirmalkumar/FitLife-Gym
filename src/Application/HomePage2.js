import React from "react";
import { Link } from "react-router-dom";

const HomePage2 = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
      <header style={{ backgroundColor: "darkred", color: "white", padding: "10px", textAlign: "center" }}>
        <h1> FitLife Gym</h1>
        <div style={{ marginTop: "10px" }}>
          <Link to="/login" style={{ marginRight: "15px", color: "white", textDecoration: "none" }}>Login</Link>
          <Link to="/register" style={{ marginRight: "15px", color: "white", textDecoration: "none" }}>Register</Link>
          <Link to="/about" style={{ marginRight: "15px", color: "white", textDecoration: "none" }}>About</Link>
          <Link to="/features" style={{ marginRight: "15px", color: "white", textDecoration: "none" }}>Programs</Link>
          <Link to="/feedback" style={{ color: "white", textDecoration: "none" }}>Feedback</Link>
        </div>
      </header>

      <main style={{ textAlign: "center", padding: "20px", flex: 1 }}>
        <h2>Welcome to FitLife Gym </h2>
        <p>
          Your one-stop fitness destination. Get stronger, stay healthier, and achieve your body goals with us.<br />
          Join today to access professional trainers, modern equipment, and fun workout sessions!
        </p>
      </main>

      <footer style={{ backgroundColor: "grey", color: "white", textAlign: "center", padding: "10px" }}>
        Contact: Monaravi@gmail.com <br />
        Phone: 9876543210
      </footer>
    </div>
  );
};

export default HomePage2;
