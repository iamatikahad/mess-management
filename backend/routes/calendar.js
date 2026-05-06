const router = require('express').Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/roleCheck');
const { CalendarEvent } = require('../models');
const { Op } = require('sequelize');

router.post('/', auth, admin('super_admin'), async (req, res) => {
  const event = await CalendarEvent.create({ ...req.body, messId: req.user.messId });
  res.json(event);
});

router.get('/', auth, async (req, res) => {
  const { start, end } = req.query;
  const where = { messId: req.user.messId };
  if (start && end) where.date = { [Op.between]: [start, end] };
  const events = await CalendarEvent.findAll({ where });
  res.json(events);
});

module.exports = router;
