const cron = require('node-cron');
const { Expense, sequelize } = require('../models');
const { Op } = require('sequelize');

cron.schedule('0 0 1 * *', async () => {
  // Find all recurring expenses
  const recurringExpenses = await Expense.findAll({
    where: {
      recurring: { [Op.ne]: null },
      'recurring.isRecurring': true
    }
  });
  for (const exp of recurringExpenses) {
    const recurData = exp.recurring;
    const today = new Date();
    const nextDate = recurData.nextDate ? new Date(recurData.nextDate) : null;
    if (!nextDate || nextDate <= today) {
      // Create new expense entry
      const newExp = await Expense.create({
        title: exp.title,
        amount: exp.amount,
        category: exp.category,
        createdBy: exp.createdBy,
        messId: exp.messId,
        shareType: exp.shareType,
        sharedAmount: exp.sharedAmount,
        date: today
      });
      // Update next date (e.g., add interval)
      let newNextDate;
      if (recurData.interval === 'monthly') {
        newNextDate = new Date(today.getFullYear(), today.getMonth() + 1, 1);
      } else if (recurData.interval === 'yearly') {
        newNextDate = new Date(today.getFullYear() + 1, today.getMonth(), 1);
      } else {
        newNextDate = new Date(today.getFullYear(), today.getMonth() + 1, 1);
      }
      await exp.update({ recurring: { ...recurData, nextDate: newNextDate } });
    }
  }
});