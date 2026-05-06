const router = require('express').Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/roleCheck');
const upload = require('../middleware/upload');
const { Mess, User, sequelize } = require('../models');
const jwt = require('jsonwebtoken');

// Update mess name
router.put('/mess-name', auth, async (req, res) => {
  await req.user.update({ messName: req.body.messName });
  res.json({ messName: req.body.messName });
});

// Upload mess logo (admin only)
router.post('/logo', auth, admin('super_admin'), upload.single('logo'), async (req, res) => {
  if (req.file) {
    await req.user.update({ messLogo: req.file.path });
    return res.json({ logo: req.file.path });
  }
  res.status(400).json({ error: 'No file uploaded' });
});

// Set user preference: language (store in a separate UserPreference model or a JSON field)
router.put('/language', auth, async (req, res) => {
  // In production, add a 'preferences' JSON column in User model
  // For now, just acknowledge
  res.json({ language: req.body.language });
});

// Dark mode preference
router.put('/dark-mode', auth, async (req, res) => {
  // Store in preferences
  res.json({ darkMode: req.body.darkMode });
});

// Logout from all devices - invalidate all tokens (blacklist)
// Simplified: change user's JWT secret or maintain a token blacklist in Redis
// Here we'll add a tokenVersion column and increment it
router.post('/logout-all', auth, async (req, res) => {
  // Add tokenVersion field to User model and increment
  await req.user.update({ tokenVersion: (req.user.tokenVersion || 0) + 1 });
  res.json({ message: 'Logged out from all devices' });
});

// Update guest configuration (admin)
router.put('/guest-config', auth, admin('super_admin'), async (req, res) => {
  const { guestMealRate, guestMealLimit, allowGuestForAll } = req.body;
  const mess = await Mess.findByPk(req.user.messId);
  if (mess) {
    await mess.update({ guestMealRate, guestMealLimit });
  }
  // Also update GuestConfig model if exists
  const GuestConfig = require('../models/GuestConfig');
  let config = await GuestConfig.findOne({ where: { messId: req.user.messId } });
  if (!config) config = await GuestConfig.create({ messId: req.user.messId });
  await config.update({ guestMealRate, maxGuestPerMeal: guestMealLimit, allowGuestForAll });
  res.json({ success: true });
});

module.exports = router;