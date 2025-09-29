import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage2 from "./HomePage2";
import About2 from "./About2";
import Features2 from "./Features2";
import Feedback2 from "./Feedback2";
import Login1 from "./Login1";
import Register1 from "./Register1";

const Manage2 = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage2 />} />
        <Route path="/about" element={<About2 />} />
        <Route path="/features" element={<Features2 />} />
        <Route path="/feedback" element={<Feedback2 />} />
        <Route path="/login" element={<Login1 />} />
        <Route path="/register" element={<Register1 />} />
      </Routes>
    </Router>
  );
};

export default Manage2;
