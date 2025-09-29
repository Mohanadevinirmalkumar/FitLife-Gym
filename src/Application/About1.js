import React from "react";
import { Link } from "react-router-dom";
import "./App.css";

const About1 = () => {
  return (
    <div className="main-content">
      <h2>About Ooty</h2>
      <p style={{ maxWidth: "600px", margin: "0 auto" }}>
        Ooty, short for Ootacamund and officially known as Udhagamandalam, is a hill station in Tamil Nadu. 
        It is surrounded by the Nilgiri Hills and is famous for its beautiful landscapes, pleasant climate, 
        tea plantations, and lakes.
      </p>
      <br />
      <Link to="/">Back to Home</Link>
    </div>
  );
};

export default About1;
