const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });
const { prisma } = require('./backend/prisma');

function toIndiaMidnight(date) {
  const dt = new Date(date);
  const indiaDate = dt.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  return new Date(`${indiaDate}T00:00:00+05:30`);
}

function getIndiaWeekday(date) {
  return new Date(date).toLocaleString('en-US', { timeZone: 'Asia/Kolkata', weekday: 'short' });
}

function getWeekStart(date) {
  const indiaMidnight = toIndiaMidnight(date);
  const weekday = getIndiaWeekday(indiaMidnight);
  const weekdayIndex = {
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
    Sun: 0,
  }[weekday] ?? 1;
  const start = new Date(indiaMidnight);
  const diff = weekdayIndex === 0 ? -6 : 1 - weekdayIndex;
  start.setDate(start.getDate() + diff);
  return toIndiaMidnight(start);
}

function getWeekEnd(date) {
  const start = getWeekStart(date);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  return toIndiaMidnight(end);
}

async function main() {
  const phone = process.env.USER_PHONE;
  if (!phone) {
    throw new Error('Set USER_PHONE to the account to inspect.');
  }

  const user = await prisma.user.findUnique({ where: { phoneNumber: phone } });
  if (!user) {
    console.log('User not found.');
    process.exit(1);
  }
  console.log('User balance:', user.balance);

  const now = new Date();
  const weekStart = getWeekStart(now);
  const weekEnd = getWeekEnd(now);
  console.log('Week range:', weekStart.toISOString(), 'to', weekEnd.toISOString());

  const earnings = await prisma.investmentEarning.findMany({
    where: {
      transaction: { userId: user.id },
      creditedAt: { gte: weekStart, lt: weekEnd },
    },
    orderBy: { creditedAt: 'asc' },
  });

  const total = earnings.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  console.log('Earnings records count:', earnings.length);
  earnings.forEach((e) => {
    console.log(`${e.creditedAt.toISOString()} | ${e.status} | ${e.amount}`);
  });
  console.log('Weekly gain sum from earnings records:', total.toFixed(2));

  const activeTransactions = await prisma.transaction.findMany({
    where: { userId: user.id, type: 'investment', investmentStatus: 'Active' },
  });
  const dailyGainSum = activeTransactions.reduce((sum, t) => sum + Number(t.dailyProfit || 0), 0);
  console.log('Active investment count:', activeTransactions.length);
  console.log('Sum of dailyProfit across active investments:', dailyGainSum.toFixed(2));

  await prisma.$disconnect();
}

main().catch((err) => {
  console.error(err);
  prisma.$disconnect().finally(() => process.exit(1));
});
