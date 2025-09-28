// src/components/PostCard.jsx
import React from "react";

export default function PostCard({ post, onEdit, onDelete }) {
  const { id, title, content, author, createdAt, updatedAt } = post;

  return (
    <div className="post-card">
      <h3>{title}</h3>
      <p>{content}</p>

      <div className="post-meta">
        <span><b>Author:</b> {author || "Necunoscut"}</span><br />
        <span><i>Created: {new Date(createdAt).toLocaleString()}</i></span><br />
        <span><i>Updated: {new Date(updatedAt).toLocaleString()}</i></span>
      </div>

      {localStorage.getItem("jwt") && (
        <div className="post-actions">
          <button className="edit-btn" onClick={() => onEdit(post)}>Edit</button>
          <button className="delete-btn" onClick={() => onDelete(id)}>Delete</button>
        </div>
      )}
    </div>
  );
}
