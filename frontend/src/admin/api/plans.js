import adminClient from './client';

export async function fetchAdminPlans() {
  const { data } = await adminClient.get('/admin/plans');
  return data.plans;
}

export async function createPlan(payload) {
  const { data } = await adminClient.post('/admin/plans', payload);
  return data.plan;
}

export async function updatePlan(code, patch) {
  const { data } = await adminClient.patch(`/admin/plans/${code}`, patch);
  return data.plan;
}

export async function setPlanActive(code, active) {
  const { data } = await adminClient.patch(`/admin/plans/${code}/active`, {
    active,
  });
  return data.plan;
}
