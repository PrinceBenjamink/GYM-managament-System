const API_BASE_URL = 'http://localhost:5000/api';

// Get all plans
export const getPlans = async () => {
  const response = await fetch(`${API_BASE_URL}/plans`);
  const data = await response.json();
  if (!data.success) throw new Error(data.message);
  return data.data;
};

// Create new plan (admin only)
export const createPlan = async (planData) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE_URL}/plans`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(planData)
  });
  const data = await response.json();
  if (!data.success) throw new Error(data.message);
  return data.data;
};

// Update plan (admin only)
export const updatePlan = async (planId, planData) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE_URL}/plans/${planId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(planData)
  });
  const data = await response.json();
  if (!data.success) throw new Error(data.message);
  return data.data;
};

// Delete plan (admin only)
export const deletePlan = async (planId) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE_URL}/plans/${planId}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await response.json();
  if (!data.success) throw new Error(data.message);
  return data;
};