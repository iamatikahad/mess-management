const router = require('express').Router();
const auth = require('../middleware/auth');
const { Meal, Expense } = require('../models');
const parseVoiceCommand = require('../utils/voiceParser');

router.post('/', auth, async (req, res) => {
  const { command } = req.body;
  const parsed = parseVoiceCommand(command);
  if (!parsed) return res.status(400).json({ error: 'Could not understand command' });

  switch (parsed.type) {
    case 'meal':
      const meal = await Meal.create({
        userId: req.user.id,
        date: new Date(),
        type: parsed.mealType,
        count: parsed.count,
        messId: req.user.messId
      });
      return res.json({ success: true, action: 'meal_added', meal });
    case 'expense':
      return res.json({ success: true, action: 'expense_form', category: parsed.category });
    default:
      return res.status(400).json({ error: 'Unknown command type' });
  }
});

module.exports = router;