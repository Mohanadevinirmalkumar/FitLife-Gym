import React from "react";
import { Link } from "react-router-dom";
import "./App.css";

const HomePage1 = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header>
        <h1>Explore Ooty</h1>
        <div className="nav-links">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/about">About</Link>
          <Link to="/features">Features</Link>
          <Link to="/feedback">Feedback</Link>
        </div>
      </header>

      <main className="main-content">
        <h2>Welcome to the Queen of Hills!</h2>
        <p>
         <p>
  Ooty, the "Queen of Hill Stations," is nestled in the Nilgiri Hills of Tamil Nadu. <br></br> 
  <br></br>
  Wrapped in misty clouds, it charms visitors with rolling tea plantations, eucalyptus-scented air, 
  and winding roads that reveal postcard-perfect views. <br></br> <br></br>
  A toy train ride through valleys, 
  peaceful lakes, pine forests, and homemade chocolates make Ooty not just a destination 
  but an unforgettable experience where nature slows down time.
</p>

        </p>
      </main>

      <footer>
        Contact: Monaravi@gmail.com <br />
        Phone: 9994950996
      </footer>
    </div>
  );
};

export default HomePage1;
