import adminClient from './client';

export async function fetchUsers({ q = '', page = 1, limit = 20 } = {}) {
  const { data } = await adminClient.get('/admin/users', {
    params: { q, page, limit },
  });
  return data;
}

export async function fetchUserById(id) {
  const { data } = await adminClient.get(`/admin/users/${id}`);
  return data.user;
}

export async function setUserBlocked(id, blocked) {
  const { data } = await adminClient.patch(`/admin/users/${id}/block`, {
    blocked,
  });
  return data.user;
}

export async function setUserCredits(id, credits) {
  const { data } = await adminClient.patch(`/admin/users/${id}/credits`, {
    credits,
  });
  return data.user;
}
