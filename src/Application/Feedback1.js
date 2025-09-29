import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./App.css";

const Feedback1 = () => {
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you " + name + " for your feedback!");
    setName("");
    setFeedback("");
  };

  return (
    <div className="form-container">
      <h2>Feedback</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label><br />
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} /><br /><br />
        <label>Your Feedback:</label><br />
        <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} /><br /><br />
        <button type="submit">Submit</button>
      </form>
      <br /><br />
      <Link to="/">Back to Home</Link>
    </div>
  );
};

export default Feedback1;
