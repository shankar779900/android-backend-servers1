const ALLOWED_PLAN_AMOUNTS = {
  equity: [2000, 3500, 5000, 10000, 20000, 30000, 40000, 50000, 100000, 150000, 200000, 250000, 300000],
  fno: [2000, 3500, 10000, 30000, 50000],
  futures: [2000, 3500, 10000, 30000, 50000],
  options: [2000, 3500, 10000, 30000, 50000],
  commodities: [10000, 15000, 27000, 41000, 46000, 48000, 65000, 95000],
};

const DEFAULT_ALLOWED_PLAN_AMOUNTS = [10000, 30000, 50000];

function getAllowedPlanAmounts(planType) {
  return ALLOWED_PLAN_AMOUNTS[planType] || DEFAULT_ALLOWED_PLAN_AMOUNTS;
}

function getEquityPlanReturnPercent(amount) {
  const numericAmount = Number(amount || 0);
  if (!ALLOWED_PLAN_AMOUNTS.equity.includes(numericAmount)) return null;
  return numericAmount >= 150000 ? 45 : 40;
}

module.exports = { getAllowedPlanAmounts, getEquityPlanReturnPercent };
