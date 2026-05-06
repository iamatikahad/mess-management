const router = require('express').Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/roleCheck');
const { Op } = require('sequelize');
const { User, Announcement } = require('../models');
const { sendMobilePush } = require('../utils/pushNotif');

router.post('/register-token', auth, async (req, res) => {
  await req.user.update({ fcmToken: req.body.token });
  res.json({ success: true });
});

router.post('/send-announcement', auth, admin('super_admin'), async (req, res) => {
  const { title, body } = req.body;
  const announcement = await Announcement.create({ messId: req.user.messId, title, body, createdBy: req.user.id });
  const members = await User.findAll({ where: { messId: req.user.messId, fcmToken: { [Op.ne]: null } } });
  for (const member of members) {
    if (member.fcmToken) await sendMobilePush(member.fcmToken, title, body);
  }
  res.json(announcement);
});

router.get('/announcements', auth, async (req, res) => {
  const announcements = await Announcement.findAll({ where: { messId: req.user.messId }, order: [['createdAt','DESC']] });
  res.json(announcements);
});

module.exports = router;
