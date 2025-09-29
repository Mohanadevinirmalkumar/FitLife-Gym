import React from "react";
import { Link } from "react-router-dom";

const About2 = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header style={{ backgroundColor: "darkred", color: "white", padding: "10px", textAlign: "center" }}>
        <h1>About FitLife Gym</h1>
        <div className="nav-links">
          <Link to="/">Home</Link>
        </div>
      </header>

      <main className="main-content" style={{ textAlign: "center", padding: "20px" }}>
        <p>
          FitLife Gym was founded with a mission to help people achieve their fitness goals.  
          We offer a variety of workout programs, personal training, yoga, Zumba, and weight training.  
          Our certified trainers and state-of-the-art equipment ensure you stay motivated and safe.  
        </p>
      </main>

      <footer style={{ backgroundColor: "grey", color: "white", textAlign: "center", padding: "10px" }}>
        Contact: fitlife@gmail.com <br />
        Phone: 9876543210
      </footer>
    </div>
  );
};

export default About2;
