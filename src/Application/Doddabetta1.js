import React from "react";
import { Link } from "react-router-dom";

const Doddabetta1 = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header>
        <h1>Doddabetta Peak</h1>
        <div className="nav-links">
          <Link to="/features">Back to Features</Link>
        </div>
      </header>

      <main className="main-content">
       <p>
  Doddabetta, standing at an altitude of 8,650 feet, is the highest peak in the Nilgiri Hills and one of the most popular viewpoints near Ooty. 
  <br></br> <br></br>
  From the top, visitors can see a breathtaking 360-degree view of the surrounding blue hills, dense forests, and distant villages. 
  <br></br> <br></br>
  The peak is often covered in cool mist, adding a magical touch to the experience. 
<br></br> <br></br>
  Adventure seekers enjoy trekking up the hill, while nature lovers are drawn to the rich variety of flora and fauna that thrive in this high-altitude environment.
</p>

      </main>

      <footer>
        Contact: Monaravi@gmail.com | Phone: 9994950996
      </footer>
    </div>
  );
};

export default Doddabetta1;
