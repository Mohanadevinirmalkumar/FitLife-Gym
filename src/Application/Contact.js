import React from "react";
import { Link } from "react-router-dom";


const Contact = () => {
  return (
    <div className="main-content">
      <h2>Contact</h2>
      <p style={{ maxWidth: "600px", margin: "0 auto" }}>
    Phone:9988776655
    email:mona@gmail.com
      </p>
      <br />
      <Link to="/">Back to Home</Link>
    </div>
  );
};

export default Contact;