import { useEffect, useState } from 'react';
import { createPost, getUsers } from '../api';

export default function PostForm({ onCreated }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [authorId, setAuthorId] = useState(import.meta.env.VITE_AUTHOR_ID || '');
  const [users, setUsers] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  // Users load karo — dropdown ke liye
  useEffect(() => {
    getUsers()
      .then((list) => {
        setUsers(list);
        // Agar env mein authorId nahi hai, pehla user auto-select
        if (!authorId && list.length > 0) setAuthorId(list[0]._id);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);

    try {
      const fd = new FormData();
      fd.append('title', title);
      fd.append('content', content);
      if (authorId) fd.append('authorId', authorId);
      if (image) fd.append('image', image);

      const newPost = await createPost(fd);
      onCreated(newPost);

      setTitle('');
      setContent('');
      setImage(null);
      e.target.reset();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h2>Create New Post</h2>

      {formError && <div className="form-error">⚠️ {formError}</div>}

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        disabled={submitting}
      />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        rows={4}
        disabled={submitting}
      />

      {users.length > 0 && (
        <select
          value={authorId}
          onChange={(e) => setAuthorId(e.target.value)}
          disabled={submitting}
        >
          <option value="">— Select author —</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name} ({u.email})
            </option>
          ))}
        </select>
      )}

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0] || null)}
        disabled={submitting}
      />

      <button type="submit" disabled={submitting}>
        {submitting ? 'Submitting…' : 'Create Post'}
      </button>
    </form>
  );
}
