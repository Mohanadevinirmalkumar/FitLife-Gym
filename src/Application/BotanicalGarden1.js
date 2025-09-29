import React from "react";
import { Link } from "react-router-dom";

const BotanicalGarden1 = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header>
        <h1>Botanical Garden</h1>
        <div className="nav-links">
          <Link to="/features">Back to Features</Link>
        </div>
      </header>

      <main className="main-content">
 <p>
  The Government Botanical Garden in Ooty is a sprawling 55-acre wonderland that showcases the region’s incredible biodiversity.<br></br> <br></br>
  Established in 1848, it is home to thousands of species of plants, trees, and flowers, including rare orchids and exotic ferns. <br></br> <br></br>
  A highlight of the garden is the 20-million-year-old fossilized tree, which fascinates both tourists and researchers. <br></br> <br></br>
  With its terraced layout, wide lawns, and colorful flowerbeds, the garden is a peaceful escape for nature lovers, photographers, and anyone seeking to enjoy Ooty’s natural beauty.
</p>

      </main>

      <footer>
        Contact: Monaravi@gmail.com | Phone: 9994950996
      </footer>
    </div>
  );
};

export default BotanicalGarden1;
