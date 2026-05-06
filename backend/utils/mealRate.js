const { Expense, Meal, sequelize } = require('../models');
const { Op } = require('sequelize');

async function calculateMealRate(messId, month, year) {
  const start = `${year}-${String(month+1).padStart(2,'0')}-01`;
  const end = new Date(year, month+1, 0).toISOString().slice(0,10);
  const totalExpense = await Expense.sum('amount', { where: { messId, date: { [Op.between]: [start, end] } } });
  const totalMeal = await Meal.sum(sequelize.literal('"count" + "guestCount"'), { where: { messId, date: { [Op.between]: [start, end] } } });
  return totalExpense / (totalMeal || 1);
}

async function getMemberMonthlyCost(userId, messId, month, year) {
  const mealRate = await calculateMealRate(messId, month, year);
  const start = `${year}-${String(month+1).padStart(2,'0')}-01`;
  const end = new Date(year, month+1, 0).toISOString().slice(0,10);
  const meals = await Meal.sum(sequelize.literal('"count" + "guestCount"'), { where: { userId, date: { [Op.between]: [start, end] } } });
  const mealCost = (meals || 0) * mealRate;
  const expenseShare = await Expense.sum('sharedAmount', { where: { messId, date: { [Op.between]: [start, end] }, '$sharedWith.id$': userId }, include: [{ association: 'sharedWith', required: true }] });
  return { mealCost, expenseShare: expenseShare || 0 };
}

module.exports = { calculateMealRate, getMemberMonthlyCost };
