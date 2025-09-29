import React from "react";
import { Link } from "react-router-dom";

const Features2 = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header style={{ backgroundColor: "darkred", color: "white", padding: "10px", textAlign: "center" }}>
        <h1>Our Programs</h1>
        <div className="nav-links">
          <Link to="/">Home</Link>
        </div>
      </header>

      <main className="main-content" style={{ textAlign: "center", padding: "20px" }}>
        <h2> Programs We Offer</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li> Strength Training</li>
          <li> Cardio & Endurance</li>
          <li> Yoga & Meditation</li>
          <li> Zumba & Dance Fitness</li>
          <li> Boxing & Crossfit</li>
        </ul>
      </main>

      <footer style={{ backgroundColor: "grey", color: "white", textAlign: "center", padding: "10px" }}>
        Contact: fitlife@gmail.com <br />
        Phone: 9876543210
      </footer>
    </div>
  );
};

export default Features2;
