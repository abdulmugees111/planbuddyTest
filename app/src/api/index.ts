import { Plan, Horizon } from '../types';

const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

export async function createPlan(goal: string, horizon: Horizon): Promise<Plan> {
  if (!BASE_URL) {
    throw new Error('API base URL not configured');
  }

  const resp = await fetch(`${BASE_URL}/plan`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      goal,
      horizon,
    }),
  });

  if (!resp.ok) {
    const err = await resp.json().catch(() => ({}));
    throw new Error(err.error ?? 'Failed to create plan');
  }

  return await resp.json();
}
