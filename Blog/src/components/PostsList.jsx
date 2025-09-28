// src/components/PostsList.jsx
import React, { useEffect, useState } from "react";
import postsApi from "../api/postsApi";
import PostCard from "./PostCard";
import './PostsList.css';

export default function PostsList({ onPostUpdated, onPostDeleted }) {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPosts = async () => {
    setIsLoading(true);
    try {
      const res = await postsApi.getAll();
      setPosts(res.data);
      setError("");
    } catch (err) {
      console.error("Eroare la fetch posts:", err);
      setError("Nu s-au putut încărca postările.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id) => {
    try {
      await postsApi.delete(id);
      if (onPostDeleted) onPostDeleted();
    } catch (err) {
      console.error("Eroare la ștergere post:", err);
    }
  };

  if (isLoading) return <p>Loading posts...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (posts.length === 0) return <p>Nu există postări încă.</p>;

  return (
    <div className="posts-container">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onEdit={onPostUpdated}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}
