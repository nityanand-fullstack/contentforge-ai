import adminClient from './client';

export async function fetchAdminStats() {
  const { data } = await adminClient.get('/admin/stats');
  return data;
}
