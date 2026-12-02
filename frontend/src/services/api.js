
// LOCAL DEMO API
// All operations below use demo data.
// No real ML prediction or model retraining is performed.

export const predictCustomer = async (data) => {
  const lastLogin = Number(data.last_login_days || 0);
  const watchHours = Number(data.watch_hours || 0);

  let probability = 0.5;

  probability += Math.min(lastLogin / 100, 0.35);
  probability -= Math.min(watchHours / 100, 0.25);

  probability = Math.max(0.05, Math.min(0.95, probability));
  probability = Number(probability.toFixed(2));

  let segment = 'Low';

  if (probability > 0.7) segment = 'High';
  else if (probability > 0.3) segment = 'Medium';

  return {
    prediction: probability >= 0.5 ? 1 : 0,
    probability,
    segment,
    demo: true,
  };
};

// Dashboard statistics
export const fetchDashboardStats = async () => {
  return {
    total_customers: 1000,
    churned_customers: 270,
    churn_rate: 27,
    retained_customers: 730,
    demo: true,
  };
};

// Model comparison
export const fetchModelComparison = async () => {
  return [
    { model: 'Random Forest', score: 0.89 },
    { model: 'XGBoost', score: 0.91 },
    { model: 'CatBoost', score: 0.93 },
    { model: 'Gradient Boosting', score: 0.87 },
  ];
};

// Simulated model retraining
export const triggerRetrain = async () => {
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    success: true,
    message: 'Demo retraining completed successfully.',
    demo: true,
  };
};
