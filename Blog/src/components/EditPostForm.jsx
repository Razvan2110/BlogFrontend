import { useState, useEffect } from "react";
import postsApi from "../api/postsApi";

export default function EditPostForm({ post, onPostUpdated, onCancel }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [error, setError] = useState("");
  const [file, setFile] = useState(null);

const handleFileChange = (e) => {
  setFile(e.target.files[0]);
};

  useEffect(() => {
    if (post) {
      setTitle(post.title || "");
      setContent(post.content || "");
      setAuthor(post.author || "");
    }
  }, [post]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await postsApi.update(post.id, { title, content, author });
      onPostUpdated();
    } catch (err) {
      console.error("Eroare la update:", err);
      setError(err.response?.data || "Eroare la update.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title || ""}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      />
      <textarea
        value={content || ""}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Content"
      />
      <input
        value={author || ""}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Author"
      />

      <button type="submit">Update Post</button>
      <button type="button" onClick={onCancel}>
        Cancel
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
