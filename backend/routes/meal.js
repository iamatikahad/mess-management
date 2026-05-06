const router = require('express').Router();
const auth = require('../middleware/auth');
const { Meal, User } = require('../models');
const generateMonthlyReportPDF = require('../utils/pdfGenerator');
const { Op } = require('sequelize');

router.post('/', auth, async (req, res) => {
  const { date, type, count, guestCount, guestOf, isOff } = req.body;
  if (req.user.isMealOff && !isOff) return res.status(400).json({ error: 'Meal off active. Cannot add meal.' });
  const meal = await Meal.create({ userId: req.user.id, date, type, count, guestCount, guestOf, messId: req.user.messId, isOff });
  res.json(meal);
});

router.post('/bulk', auth, async (req, res) => {
  const { entries } = req.body;
  const meals = [];
  for (let e of entries) {
    for (let type of ['breakfast','lunch','dinner']) {
      if (e[type] > 0) meals.push({ userId: req.user.id, date: e.date, type, count: e[type], guestCount: e.guestCount || 0, messId: req.user.messId });
    }
  }
  await Meal.bulkCreate(meals);
  res.json({ success: true });
});

router.put('/:id', auth, async (req, res) => {
  const meal = await Meal.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!meal) return res.status(404).json({ error: 'Not found' });
  await meal.update(req.body);
  res.json(meal);
});

router.delete('/:id', auth, async (req, res) => {
  await Meal.destroy({ where: { id: req.params.id, userId: req.user.id } });
  res.json({ success: true });
});

router.get('/history', auth, async (req, res) => {
  const meals = await Meal.findAll({ where: { userId: req.user.id, messId: req.user.messId }, order: [['date', 'DESC']] });
  res.json(meals);
});

router.get('/report/monthly', auth, async (req, res) => {
  const { month, year } = req.query;
  const meals = await Meal.findAll({ where: { userId: req.user.id, date: { [Op.between]: [`${year}-${month}-01`, `${year}-${month}-31`] } } });
  const pdfPath = await generateMonthlyReportPDF({ meals, month, year }, `meal_report_${req.user.id}.pdf`);
  res.download(pdfPath);
});

router.post('/meal-off', auth, async (req, res) => {
  await req.user.update({ isMealOff: req.body.isOff, mealOffReason: req.body.reason });
  res.json({ isMealOff: req.body.isOff });
});

module.exports = router;