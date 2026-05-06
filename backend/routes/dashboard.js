const router = require('express').Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/roleCheck');
const { User, Meal, Expense, Payment, Announcement, sequelize } = require('../models');
const { Op } = require('sequelize');

router.get('/super', auth, admin('super_admin'), async (req, res) => {
  const messId = req.user.messId;
  const totalMembers = await User.count({ where: { messId, role: 'member' } });
  const totalMeals = await Meal.sum(sequelize.literal('"count" + "guestCount"'), { where: { messId } });
  const totalExpense = await Expense.sum('amount', { where: { messId } });
  const totalBalance = await User.sum('balance', { where: { messId } });
  const dailyExpense = await Expense.findAll({ attributes: ['date', [sequelize.fn('sum', sequelize.col('amount')), 'total']], where: { messId }, group: ['date'], order: [['date', 'DESC']], limit: 30 });
  const categoryWise = await Expense.findAll({ attributes: ['category', [sequelize.fn('sum', sequelize.col('amount')), 'total']], where: { messId }, group: ['category'] });
  const memberMealBar = await Meal.findAll({ attributes: ['userId', [sequelize.fn('sum', sequelize.literal('"count" + "guestCount"')), 'total']], where: { messId }, group: ['userId'], include: [{ model: User, attributes: ['name'] }] });
  const dueMembers = await User.findAll({ where: { messId, balance: { [Op.lt]: 0 } }, attributes: ['name', 'balance'] });
  res.json({ totalMembers, totalMeals, totalExpense, totalBalance, dailyExpense, categoryWise, memberMealBar, dueMembers });
});

router.get('/member', auth, async (req, res) => {
  const userId = req.user.id;
  const balance = req.user.balance;
  const totalMeal = await Meal.sum(sequelize.literal('"count" + "guestCount"'), { where: { userId } });
  const totalExpense = await Expense.sum('amount', { where: { createdBy: userId } });
  const weeklyExpense = await Expense.findAll({ attributes: ['date', [sequelize.fn('sum', sequelize.col('amount')), 'total']], where: { createdBy: userId, date: { [Op.gte]: new Date(Date.now() - 7*24*60*60*1000) } }, group: ['date'] });
  const announcements = await Announcement.findAll({ where: { messId: req.user.messId }, order: [['createdAt', 'DESC']], limit: 5 });
  res.json({ balance, totalMeal, totalExpense, weeklyExpense, announcements });
});

module.exports = router;