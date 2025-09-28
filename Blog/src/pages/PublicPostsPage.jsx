// src/pages/PublicPostsPage.jsx
import React, { useEffect, useState } from "react";
import postsApi from "../api/postsApi";
import "../components/PostsList.css";
import Navbar from "../components/Navbar";

export default function PublicPostsPage() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await postsApi.getAll();
        setPosts(res.data);
      } catch (err) {
        console.error(err);
        setError("Nu s-au putut încărca postările.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div>
      {/* Navbarul de navigare */}
      <Navbar />

      {/* Mesaje de încărcare / eroare */}
      {isLoading && <p>Loading posts...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!isLoading && !error && posts.length === 0 && <p>Nu există postări încă.</p>}

      {/* Lista de postări */}
      <div className="posts-container">
        {!isLoading && !error && posts.map((post) => (
          <div key={post.id} className="post-card">
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <div className="post-meta">
              <span><b>Author:</b> {post.author || "Necunoscut"}</span><br />
              <span><i>Created: {new Date(post.createdAt).toLocaleString()}</i></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
