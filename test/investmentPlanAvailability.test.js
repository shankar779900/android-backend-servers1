const test = require('node:test');
const assert = require('node:assert/strict');

const { getAllowedPlanAmounts, getEquityPlanReturnPercent } = require('../utils/investmentPlanAvailability');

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

test('equity growth and pro plans use their configured canonical returns', () => {
  assert.equal(getEquityPlanReturnPercent(10000), 40);
  assert.equal(getEquityPlanReturnPercent(100000), 40);
  assert.equal(getEquityPlanReturnPercent(150000), 45);
  assert.equal(getEquityPlanReturnPercent(300000), 45);
  assert.equal(getEquityPlanReturnPercent(99999), null);
});
