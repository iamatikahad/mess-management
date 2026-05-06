const router = require('express').Router();
const auth = require('../middleware/auth');
const { Chat, User } = require('../models');
const { Op } = require('sequelize');

// Get recent chat messages (for loading history)
router.get('/', auth, async (req, res) => {
  const messages = await Chat.findAll({
    where: { messId: req.user.messId },
    order: [['timestamp', 'ASC']],
    limit: 100,
    include: [{ model: User, as: 'sender', attributes: ['id', 'name'] }]
  });
  res.json(messages);
});

// Send a message (REST fallback, but mainly socket used)
router.post('/', auth, async (req, res) => {
  const { message } = req.body;
  const chat = await Chat.create({
    messId: req.user.messId,
    senderId: req.user.id,
    message,
    timestamp: new Date()
  });
  res.json(chat);
});

module.exports = router;