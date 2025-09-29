import React from "react";
import { Link } from "react-router-dom";

const Features1 = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header>
        <h1>Explore Ooty – Features</h1>
        <div className="nav-links">
          <Link to="/">Home</Link>
        </div>
      </header>

      <main className="main-content">
        <h2>Popular Attractions</h2>
        <ul>
          <li><Link to="/botanical"> Botanical Garden</Link></li>
          <li><Link to="/lake"> Ooty Lake</Link></li>
          <li><Link to="/doddabetta"> Doddabetta Peak</Link></li>
        </ul>
      </main>

      <footer>
        Contact: Monaravi@gmail.com | Phone: 9994950996
      </footer>
    </div>
  );
};

export default Features1;
