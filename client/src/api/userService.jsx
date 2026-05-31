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

export async function signup(payload) {
  return request('/signup', { method: 'POST', body: JSON.stringify(payload) });
}

export async function login(payload) {
  const data = await request('/login', { method: 'POST', body: JSON.stringify(payload) });
  if (data.token) localStorage.setItem('organizasso_token', data.token);
  return data;
}

export async function logout() {
  localStorage.removeItem('organizasso_token');
  return { message: 'Déconnecté' };
}

export async function getMe() {
  return request('/users/me');
}

export async function getUserById(id) {
  return request(`/users/${id}`);
}

export async function updateUser(id, payload) {
  return request(`/users/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });
}

export async function getMembers() {
  return request('/users');
}

export async function getPendingUsers() {
  return request('/admin/pending-users');
}

export async function validateUser(id) {
  return request(`/admin/validate/${id}`, { method: 'PATCH' });
}

export async function rejectUser(id) {
  return request(`/admin/reject/${id}`, { method: 'PATCH' });
}

export async function promoteUser(id) {
  return request(`/admin/promote/${id}`, { method: 'PATCH' });
}

export async function demoteUser(id) {
  return request(`/admin/demote/${id}`, { method: 'PATCH' });
}
