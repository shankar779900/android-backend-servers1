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

const CANONICAL_PLANS = {
  'equity:2000': { planId: '2000', planName: 'Equity Growth Plan', planType: 'equity', amount: 2000, amountLabel: '₹2,000', returnLabel: 'Up to 40%', returnPercent: 40, durationLabel: '1 Month', premium: false },
  'equity:3500': { planId: '3500', planName: 'Equity Growth Plan', planType: 'equity', amount: 3500, amountLabel: '₹3,500', returnLabel: 'Up to 40%', returnPercent: 40, durationLabel: '1 Month', premium: false },
  'equity:5000': { planId: '5000', planName: 'Equity Growth Plan', planType: 'equity', amount: 5000, amountLabel: '₹5,000', returnLabel: 'Up to 40%', returnPercent: 40, durationLabel: '1 Month', premium: false },
  'equity:10000': { planId: '10000', planName: 'Equity Growth Plan', planType: 'equity', amount: 10000, amountLabel: '₹10,000', returnLabel: 'Up to 40%', returnPercent: 40, durationLabel: '1 Month', premium: false },
  'equity:20000': { planId: '20000', planName: 'Equity Growth Plan', planType: 'equity', amount: 20000, amountLabel: '₹20,000', returnLabel: 'Up to 40%', returnPercent: 40, durationLabel: '1 Month', premium: false },
  'equity:30000': { planId: '30000', planName: 'Equity Growth Plan', planType: 'equity', amount: 30000, amountLabel: '₹30,000', returnLabel: 'Up to 40%', returnPercent: 40, durationLabel: '1 Month', premium: false },
  'equity:40000': { planId: '40000', planName: 'Equity Growth Plan', planType: 'equity', amount: 40000, amountLabel: '₹40,000', returnLabel: 'Up to 40%', returnPercent: 40, durationLabel: '1 Month', premium: false },
  'equity:50000': { planId: '50000', planName: 'Equity Growth Plan', planType: 'equity', amount: 50000, amountLabel: '₹50,000', returnLabel: 'Up to 40%', returnPercent: 40, durationLabel: '1 Month', premium: false },
  'equity:100000': { planId: '100000', planName: 'Equity Growth Plan', planType: 'equity', amount: 100000, amountLabel: '₹1,00,000', returnLabel: 'Up to 40%', returnPercent: 40, durationLabel: '1 Month', premium: false },
  'equity:150000': { planId: '150000', planName: 'Equity Pro Plan', planType: 'equity', amount: 150000, amountLabel: '₹1,50,000', returnLabel: 'Up to 45%', returnPercent: 45, durationLabel: '1 Month', premium: true },
  'equity:200000': { planId: '200000', planName: 'Equity Pro Plan', planType: 'equity', amount: 200000, amountLabel: '₹2,00,000', returnLabel: 'Up to 45%', returnPercent: 45, durationLabel: '1 Month', premium: true },
  'equity:250000': { planId: '250000', planName: 'Equity Pro Plan', planType: 'equity', amount: 250000, amountLabel: '₹2,50,000', returnLabel: 'Up to 45%', returnPercent: 45, durationLabel: '1 Month', premium: true },
  'equity:300000': { planId: '300000', planName: 'Equity Pro Plan', planType: 'equity', amount: 300000, amountLabel: '₹3,00,000', returnLabel: 'Up to 45%', returnPercent: 45, durationLabel: '1 Month', premium: true },
  'commodities:48000': { planId: 'gold1', planName: 'Gold Savings Plan', planType: 'commodities', amount: 48000, amountLabel: '₹48,000', returnLabel: 'Up to 46%', returnPercent: 46, durationLabel: '1.5 Months', premium: false },
  'commodities:46000': { planId: 'silver1', planName: 'Silver Growth Plan', planType: 'commodities', amount: 46000, amountLabel: '₹46,000', returnLabel: 'Up to 46%', returnPercent: 46, durationLabel: '1.5 Months', premium: false },
  'commodities:95000': { planId: 'copper95000', planName: 'Hindustan Copper Limited', planType: 'commodities', amount: 95000, amountLabel: '₹95,000', returnLabel: 'Up to 46%', returnPercent: 46, durationLabel: '1.5 Months', premium: false },
  'commodities:41000': { planId: 'copper41000', planName: 'Hindustan Copper Limited', planType: 'commodities', amount: 41000, amountLabel: '₹41,000', returnLabel: 'Up to 46%', returnPercent: 46, durationLabel: '1.5 Months', premium: false },
  'commodities:27000': { planId: 'zinc27000', planName: 'Hindustan Zinc Limited', planType: 'commodities', amount: 27000, amountLabel: '₹27,000', returnLabel: 'Up to 46%', returnPercent: 46, durationLabel: '1.5 Months', premium: false },
  'commodities:65000': { planId: 'zinc65000', planName: 'Hindustan Zinc Limited', planType: 'commodities', amount: 65000, amountLabel: '₹65,000', returnLabel: 'Up to 46%', returnPercent: 46, durationLabel: '1.5 Months', premium: false },
  'fno:2000': { planId: 'fno0', planName: 'Nifty 50 Weekly Futures', planType: 'fno', amount: 2000, amountLabel: '₹2,000', returnLabel: 'Up to 9%', returnPercent: 9, durationLabel: '1 Week', premium: false },
  'fno:3500': { planId: 'fno3', planName: 'Nifty 50 Weekly Futures', planType: 'fno', amount: 3500, amountLabel: '₹3,500', returnLabel: 'Up to 9%', returnPercent: 9, durationLabel: '1 Week', premium: false },
  'fno:10000': { planId: 'fno1', planName: 'Nifty 50 Weekly Futures', planType: 'fno', amount: 10000, amountLabel: '₹10,000', returnLabel: 'Up to 9%', returnPercent: 9, durationLabel: '1 Week', premium: false },
  'fno:30000': { planId: 'fno4', planName: 'Nifty 50 Weekly Futures', planType: 'fno', amount: 30000, amountLabel: '₹30,000', returnLabel: 'Up to 9%', returnPercent: 9, durationLabel: '1 Week', premium: false },
  'fno:50000': { planId: 'fno2', planName: 'Bank Nifty Weekly Options', planType: 'fno', amount: 50000, amountLabel: '₹50,000', returnLabel: 'Up to 9%', returnPercent: 9, durationLabel: '1 Week', premium: false },
};

function getCanonicalInvestmentPlan(planType, planId, amount) {
  const normalizedType = String(planType || '').trim().toLowerCase();
  const numericAmount = Number(amount || 0);
  const plan = CANONICAL_PLANS[`${normalizedType}:${numericAmount}`];
  if (!plan) return null;
  if (String(planId || '').trim() && String(planId) !== plan.planId) return null;
  return { ...plan };
}

module.exports = { getAllowedPlanAmounts, getCanonicalInvestmentPlan };
