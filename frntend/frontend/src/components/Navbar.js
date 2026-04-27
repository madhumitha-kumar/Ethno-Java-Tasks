import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">LifeSpring Hospital</div>

      <div className="nav-links">
        <Link to="/">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/appointment">Appointment</Link>
      </div>
    </nav>
  );
}

export default Navbar;