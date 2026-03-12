import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

import Home from "./Home";                   // login/home page
import Dashboard from "./Dashboard";         // dashboard page
import BuyActionWindow from "./BuyActionWindow"; // buy window

function Apps() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />         {/* Login/Home */}
        <Route path="/dashboard" element={<Dashboard />} /> {/* Dashboard */}
        <Route path="/buy" element={<BuyActionWindow />} /> {/* Example Buy window */}
      </Routes>
    </Router>
  );
}

export default Apps;
