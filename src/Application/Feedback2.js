import React, { useState } from "react";
import { Link } from "react-router-dom";

const Feedback2 = () => {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your feedback: " + feedback);
    setFeedback("");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header style={{ backgroundColor: "darkred", color: "white", padding: "10px", textAlign: "center" }}>
        <h1>Feedback</h1>
        <div className="nav-links">
          <Link to="/">Home</Link>
        </div>
      </header>

      <main style={{ textAlign: "center", padding: "20px" }}>
        <form onSubmit={handleSubmit} style={{ display: "inline-block", textAlign: "left" }}>
          <label>Your Feedback:</label><br />
          <textarea 
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          /><br /><br />
          <button type="submit">Submit</button>
        </form>
      </main>

      <footer style={{ backgroundColor: "grey", color: "white", textAlign: "center", padding: "10px" }}>
        Contact: fitlife@gmail.com <br />
        Phone: 9876543210
      </footer>
    </div>
  );
};

export default Feedback2;
