import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage1 from "./HomePage1";
import Login1 from "./Login1";
import Register1 from "./Register1";
import About1 from "./About1";
import Features1 from "./Features1";
import Feedback1 from "./Feedback1";
import BotanicalGarden1 from "./BotanicalGarden1";
import OotyLake1 from "./OotyLake1";
import Doddabetta1 from "./Doddabetta1";

const Manage1 = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage1 />} />
        <Route path="/login" element={<Login1 />} />
        <Route path="/register" element={<Register1 />} />
        <Route path="/about" element={<About1 />} />
        <Route path="/features" element={<Features1 />} />
        <Route path="/feedback" element={<Feedback1 />} />
        <Route path="/botanical" element={<BotanicalGarden1 />} />
        <Route path="/lake" element={<OotyLake1 />} />
        <Route path="/doddabetta" element={<Doddabetta1 />} />
      </Routes>
    </Router>
  );
};

export default Manage1;
