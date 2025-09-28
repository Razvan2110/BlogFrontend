import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PublicPostsPage from "./pages/PublicPostsPage";
import LoginPage from "./pages/LoginPage";
import PostsPage from "./pages/PostsPage"; 

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<PublicPostsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin/posts" element={<PostsPage />} />
      </Routes>
    </BrowserRouter>
  );
}
