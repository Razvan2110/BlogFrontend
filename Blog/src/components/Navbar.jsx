import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css"; 

export default function Navbar() {
  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li><Link to="/">Homepage</Link></li>
        <li><Link to="/blog">Postări de pe blog</Link></li>
        <li><Link to="/login">Login</Link></li>
      </ul>
    </nav>
  );
}
