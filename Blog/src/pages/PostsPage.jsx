import { useState } from 'react';
import PostsList from '../components/PostsList';
import PostForm from '../components/PostForm';
import EditPostForm from '../components/EditPostForm';
import Navbar from "../components/Navbar";
export default function PostsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [editingPost, setEditingPost] = useState(null);

  const refreshPosts = () => setRefreshKey(prev => prev + 1);

  return (
    <>
      <Navbar />
      {editingPost ? (
        <EditPostForm 
          post={editingPost} 
          onPostUpdated={refreshPosts} 
          onCancel={() => setEditingPost(null)} 
        />
      ) : (
        <PostForm onPostCreated={refreshPosts} />
      )}

      <PostsList 
        key={refreshKey} 
        onPostUpdated={setEditingPost} 
        onPostDeleted={refreshPosts} 
      />
    </>
  );
}
