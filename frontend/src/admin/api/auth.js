import adminClient from './client';

const ADMIN_TOKEN_KEY = 'cf_admin_token';
const ADMIN_USER_KEY = 'cf_admin_user';

export async function adminLogin(payload) {
  const { data } = await adminClient.post('/admin/auth/login', payload);
  if (data.token) localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
  if (data.admin) localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(data.admin));
  return data;
}

export async function fetchAdminMe() {
  const { data } = await adminClient.get('/admin/auth/me');
  return data.admin;
}

export function adminLogout() {
  localStorage.removeItem(ADMIN_TOKEN_KEY);
  localStorage.removeItem(ADMIN_USER_KEY);
}

export function getAdminToken() {
  return localStorage.getItem(ADMIN_TOKEN_KEY);
}

export function getAdmin() {
  try {
    return JSON.parse(localStorage.getItem(ADMIN_USER_KEY)) || null;
  } catch {
    return null;
  }
}

// Decode a JWT payload without verifying the signature.
// Used only to detect client-side expiry.
function decodeJwtPayload(token) {
  try {
    const part = token.split('.')[1];
    if (!part) return null;
    const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '==='.slice((base64.length + 3) % 4);
    return JSON.parse(atob(padded));
  } catch {
    return null;
  }
}

export function isAdminAuthenticated() {
  const token = getAdminToken();
  if (!token) return false;
  const payload = decodeJwtPayload(token);
  if (!payload) return false;
  if (payload.kind !== 'admin') return false;
  if (typeof payload.exp !== 'number') return true;
  return payload.exp * 1000 > Date.now();
}
