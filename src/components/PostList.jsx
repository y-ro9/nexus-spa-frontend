import { useState } from 'react';
import { deletePost } from '../api';

export default function PostList({ posts, onDeleted }) {
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id) => {
    if (!confirm('Delete this post?')) return;
    setDeletingId(id);
    try {
      await deletePost(id);
      onDeleted(id); // local DOM update
    } catch (err) {
      alert('Delete failed: ' + err.message);
    } finally {
      setDeletingId(null);
    }
  };

  if (posts.length === 0) {
    return <div className="empty">No posts yet. Create one above! 👆</div>;
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <article key={post._id} className="post-card">
          {post.imageUrl && (
            <img src={post.imageUrl} alt={post.title} className="post-image" />
          )}
          <div className="post-body">
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <div className="post-meta">
              <span>
                {post.authorId?.name ? `by ${post.authorId.name}` : 'Unknown author'}
              </span>
              <span>{new Date(post.createdAt).toLocaleString()}</span>
            </div>
            <button
              className="delete-btn"
              onClick={() => handleDelete(post._id)}
              disabled={deletingId === post._id}
            >
              {deletingId === post._id ? 'Deleting…' : '🗑️ Delete'}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
