import { useState, useEffect } from 'react';
import { getPosts } from './api';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import ErrorBoundary from './components/ErrorBoundary';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleCreated = (newPost) => setPosts((prev) => [newPost, ...prev]);
  const handleDeleted = (id) => setPosts((prev) => prev.filter((p) => p._id !== id));

  return (
    <ErrorBoundary>
      <div className="container">
        <header className="header">
  <h1>🌐 Nexus Content Hub</h1>
  <p className="subtitle">Seamless Integration • React + Express + MongoDB + Cloudinary</p>
</header>

        <PostForm onCreated={handleCreated} />

        <section className="posts-section">
          <div className="section-header">
            <h2>All Posts</h2>
            <button className="retry-btn" onClick={loadPosts}>🔄 Refresh</button>
          </div>

          {loading && <div className="loading">Loading…</div>}

          {error && (
            <div className="error-box">
              ⚠️ <strong>Error:</strong> {error}
              <button onClick={loadPosts} className="retry-btn">Retry</button>
            </div>
          )}

          {!loading && !error && (
            <PostList posts={posts} onDeleted={handleDeleted} />
          )}
        </section>
      </div>
    </ErrorBoundary>
  );
}
