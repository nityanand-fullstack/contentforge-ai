import adminClient from './client';

export async function fetchGenerations({
  q = '',
  type = '',
  page = 1,
  limit = 20,
} = {}) {
  const { data } = await adminClient.get('/admin/generations', {
    params: { q, type, page, limit },
  });
  return data;
}

export async function fetchGenerationById(id) {
  const { data } = await adminClient.get(`/admin/generations/${id}`);
  return data.generation;
}
