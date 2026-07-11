import adminClient from './client';

export async function fetchTransactions({
  q = '',
  status = '',
  page = 1,
  limit = 20,
} = {}) {
  const { data } = await adminClient.get('/admin/transactions', {
    params: { q, status, page, limit },
  });
  return data;
}

export async function fetchTransactionStats() {
  const { data } = await adminClient.get('/admin/transactions/stats');
  return data;
}

export async function deletePendingTransaction(id) {
  const { data } = await adminClient.delete(`/admin/transactions/${id}`);
  return data;
}

export async function deleteAllPendingTransactions() {
  const { data } = await adminClient.delete('/admin/transactions/pending');
  return data;
}
