import React from "react";
import { Link } from "react-router-dom";

const OotyLake1 = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header>
        <h1>Ooty Lake</h1>
        <div className="nav-links">
          <Link to="/features">Back to Features</Link>
        </div>
      </header>

      <main className="main-content">
        <p>
         <p>
  Ooty Lake, an artificial lake created in the 19th century, is one of the most iconic attractions in Ooty. <br></br> <br></br>
  Surrounded by tall eucalyptus trees and lush greenery, the lake stretches over 65 acres and is famous for its calm waters.<br></br> <br></br>
  Visitors can enjoy boating in pedal boats, rowboats, or motor boats while taking in the scenic beauty of the hills reflected on the water. <br></br> <br></br>
  The lake area also offers fun activities like horse riding and cycling, making it a lively spot for families and tourists alike.
</p>

        </p>
      </main>

      <footer>
        Contact: Monaravi@gmail.com | Phone: 9994950996
      </footer>
    </div>
  );
};

export default OotyLake1;
