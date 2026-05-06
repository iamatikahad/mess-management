const router = require('express').Router();
const auth = require('../middleware/auth');
const { User } = require('../models');

router.get('/members', auth, async (req, res) => {
  const members = await User.findAll({ where: { messId: req.user.messId, role: 'member' }, attributes: ['id', 'name'] });
  res.json(members);
});

module.exports = router;