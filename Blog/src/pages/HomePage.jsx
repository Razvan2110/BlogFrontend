// src/pages/HomePage.jsx
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function HomePage() {
  return (
    <div style={{ padding: "2rem" }}>
      <Navbar />
      <h1>Blogul Meu</h1>
      <p>Bine ai venit pe blogul nostru! Aici poți citi toate postările publice.</p>
      <Link to="/blog">Vezi postările de pe Blog</Link>
    </div>
  );
}
