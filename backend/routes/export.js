const router = require('express').Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/roleCheck');
const { User, Meal, Expense, Payment } = require('../models');
const { Parser } = require('json2csv');

router.get('/all', auth, admin('super_admin'), async (req, res) => {
  const messId = req.user.messId;
  const users = await User.findAll({ where: { messId }, attributes: { exclude: ['password', 'twoFactorSecret'] } });
  const meals = await Meal.findAll({ where: { messId } });
  const expenses = await Expense.findAll({ where: { messId } });
  const payments = await Payment.findAll({ where: { messId } });

  const exportData = { users, meals, expenses, payments };
  const format = req.query.format || 'json';

  if (format === 'csv') {
    // Flatten data into multiple CSV files? For simplicity, combine all.
    const allRecords = [...users.map(u => ({ type: 'user', ...u.toJSON() })),
                        ...meals.map(m => ({ type: 'meal', ...m.toJSON() })),
                        ...expenses.map(e => ({ type: 'expense', ...e.toJSON() })),
                        ...payments.map(p => ({ type: 'payment', ...p.toJSON() }))];
    const parser = new Parser();
    const csv = parser.parse(allRecords);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=export.csv');
    return res.send(csv);
  } else {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename=export.json');
    return res.json(exportData);
  }
});

module.exports = router;