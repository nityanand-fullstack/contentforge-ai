import client from './client';

export async function fetchPlans() {
  const { data } = await client.get('/plans');
  return data.plans;
}

export async function createOrder(plan_code) {
  const { data } = await client.post('/payment/create-order', { plan_code });
  return data;
}

export async function verifyPayment(payload) {
  const { data } = await client.post('/payment/verify', payload);
  return data;
}
