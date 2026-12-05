const test = require('node:test');
const assert = require('node:assert/strict');

const { getAllowedPlanAmounts, getCanonicalInvestmentPlan } = require('../utils/investmentPlanAvailability');

test('equity plans include the configured amounts below ₹5,000', () => {
  const amounts = getAllowedPlanAmounts('equity');

  assert.ok(amounts.includes(2000));
  assert.ok(amounts.includes(3500));
});

test('F&O plans include the configured amounts below ₹5,000', () => {
  for (const planType of ['fno', 'futures', 'options']) {
    const amounts = getAllowedPlanAmounts(planType);
    assert.ok(amounts.includes(2000), `${planType} should allow ₹2,000`);
    assert.ok(amounts.includes(3500), `${planType} should allow ₹3,500`);
  }
});

test('existing supported amounts remain available', () => {
  assert.ok(getAllowedPlanAmounts('equity').includes(5000));
  assert.deepEqual(getAllowedPlanAmounts('commodities'), [10000, 15000, 27000, 41000, 46000, 48000, 65000, 95000]);
});

test('investment plan metadata is canonical and rejects mismatched plan IDs', () => {
  const plan = getCanonicalInvestmentPlan('equity', '2000', 2000);
  assert.equal(plan.planName, 'Equity Growth Plan');
  assert.equal(plan.returnPercent, 40);
  assert.equal(plan.durationLabel, '1 Month');
  assert.equal(getCanonicalInvestmentPlan('equity', '3500', 2000), null);
  assert.equal(getCanonicalInvestmentPlan('equity', '2000', 9999), null);
});

test('equity pro plans use a 45% return', () => {
  const plan = getCanonicalInvestmentPlan('equity', '300000', 300000);

  assert.equal(plan.planName, 'Equity Pro Plan');
  assert.equal(plan.returnPercent, 45);
  assert.equal(plan.premium, true);
});
