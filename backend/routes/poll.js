const router = require('express').Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/roleCheck');
const { Poll } = require('../models');

router.post('/', auth, admin('super_admin'), async (req, res) => {
  const poll = await Poll.create({ ...req.body, messId: req.user.messId });
  res.json(poll);
});

router.post('/vote/:id', auth, async (req, res) => {
  const poll = await Poll.findByPk(req.params.id);
  if (!poll || !poll.isActive) return res.status(400).json({ error: 'Poll not active' });
  const options = poll.options;
  const optIndex = options.findIndex(o => o.text === req.body.option);
  if (optIndex === -1) return res.status(400).json({ error: 'Invalid option' });
  if (options[optIndex].votes.includes(req.user.id)) return res.status(400).json({ error: 'Already voted' });
  options[optIndex].votes.push(req.user.id);
  await poll.update({ options });
  res.json(poll);
});

router.get('/', auth, async (req, res) => {
  const polls = await Poll.findAll({ where: { messId: req.user.messId, isActive: true } });
  res.json(polls);
});

module.exports = router;