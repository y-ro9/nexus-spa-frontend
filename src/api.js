const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function getPosts() {
  const res = await fetch(`${API_URL}/api/posts`);
  if (!res.ok) throw new Error(`GET /api/posts failed: ${res.status}`);
  return res.json();
}

export async function createPost(formData) {
  const res = await fetch(`${API_URL}/api/posts`, {
    method: 'POST',
    body: formData,
    // ⚠️ Content-Type header mat daalo — browser khud boundary set karega
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `POST failed: ${res.status}`);
  }
  return res.json();
}

export async function deletePost(id) {
  const res = await fetch(`${API_URL}/api/posts/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`DELETE failed: ${res.status}`);
  return res.json();
}

export async function getUsers() {
  const res = await fetch(`${API_URL}/api/users`);
  if (!res.ok) throw new Error(`GET /api/users failed: ${res.status}`);
  return res.json();
}
