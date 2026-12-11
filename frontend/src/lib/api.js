const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, status, field) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.field = field;
  }
}

export function getToken() {
  return localStorage.getItem('token') || sessionStorage.getItem('token');
}

export function clearToken() {
  localStorage.removeItem('token');
  sessionStorage.removeItem('token');
}

export function saveToken(token, rememberMe) {
  clearToken();
  (rememberMe ? localStorage : sessionStorage).setItem('token', token);
}

export async function apiRequest(path, options = {}) {
  const { auth = true, headers: suppliedHeaders = {}, ...fetchOptions } = options;
  const headers = { ...suppliedHeaders };
  if (fetchOptions.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  const token = auth ? getToken() : null;
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${path}`, { ...fetchOptions, headers });
  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error('The server returned an invalid response. Please try again.');
  }

  if (!response.ok) {
    throw new ApiError(result.error || 'The request could not be completed.', response.status, result.field);
  }
  return result;
}
