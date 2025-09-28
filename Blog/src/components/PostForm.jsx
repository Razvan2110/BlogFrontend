import { useState } from 'react';
import postsApi from '../api/postsApi';

export default function PostForm({ onPostCreated }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState(''); 
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await postsApi.create({ title, content, author }); 
      setTitle('');
      setContent('');
      setAuthor('');
      onPostCreated();
    } catch (err) {
      console.error(err);
      setError(err.response?.data || 'Eroare la creare post.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        value={title} 
        onChange={e => setTitle(e.target.value)} 
        placeholder="Title" 
      />
      <textarea 
        value={content} 
        onChange={e => setContent(e.target.value)} 
        placeholder="Content" 
      />
      <input 
        value={author} 
        onChange={e => setAuthor(e.target.value)} 
        placeholder="Author" 
      />
      <button type="submit">Create Post</button>
      {error && <p style={{color: 'red'}}>{error}</p>}
    </form>
  );
}
