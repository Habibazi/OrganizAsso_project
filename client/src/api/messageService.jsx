const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

function getToken() {
  return localStorage.getItem('organizasso_token');
}

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Erreur API');
  return data;
}

export async function getMessages(forum = 'public') {
  return request(`/messages?forum=${encodeURIComponent(forum)}`);
}

export async function getMessageById(id) {
  return request(`/messages/${id}`);
}

export async function createMessage(payload) {
  return request('/messages', { method: 'POST', body: JSON.stringify(payload) });
}

export async function replyToMessage(id, payload) {
  return request(`/messages/${id}/replies`, { method: 'POST', body: JSON.stringify(payload) });
}

export async function updateMessage(id, payload) {
  return request(`/messages/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
}

export async function deleteMessage(id) {
  return request(`/messages/${id}`, { method: 'DELETE' });
}

export async function searchMessages(q, forum = 'public') {
  return request(`/messages/search?q=${encodeURIComponent(q)}&forum=${encodeURIComponent(forum)}`);
}

export async function getAdminMessages() {
  return request('/admin/messages');
}
