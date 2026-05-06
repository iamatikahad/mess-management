const router = require('express').Router();
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');
const { User, Mess } = require('../models');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const { sendSmsOtp } = require('../utils/sendOtp');
const { generateSecret, verifyToken, getQRCode } = require('../utils/twoFactor');
const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

// Store OTP temporarily (in production use Redis)
const otpStore = new Map();

// Email login
router.post('/login/email', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  if (!user || !(await user.comparePassword(password))) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, role: user.role, tokenVersion: user.tokenVersion || 0 }, JWT_SECRET);
  res.json({ token, user: { id: user.id, name: user.name, role: user.role, messId: user.messId, balance: user.balance } });
});

// Send OTP
router.post('/login/mobile', async (req, res) => {
  const { mobile } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore.set(mobile, { otp, expires: Date.now() + 5 * 60 * 1000 });
  await sendSmsOtp(mobile, otp);
  res.json({ message: 'OTP sent' });
});

// Verify OTP
router.post('/login/mobile/verify', async (req, res) => {
  const { mobile, otp } = req.body;
  const record = otpStore.get(mobile);
  if (!record || record.otp !== otp || record.expires < Date.now()) return res.status(401).json({ error: 'Invalid or expired OTP' });
  let user = await User.findOne({ where: { mobile } });
  if (!user) {
    // Auto-register new user as member
    user = await User.create({ name: mobile, mobile, password: Math.random().toString(36), role: 'member' });
    // Create default mess if needed
    const mess = await Mess.create({ name: 'House-12', code: mobile.slice(-6), superAdminId: user.id });
    await user.update({ messId: mess.id });
  }
  const token = jwt.sign({ id: user.id, role: user.role, tokenVersion: user.tokenVersion || 0 }, JWT_SECRET);
  res.json({ token, user: { id: user.id, name: user.name, role: user.role, messId: user.messId, balance: user.balance } });
});

// Password reset request
router.post('/reset-password', async (req, res) => {
  const { emailOrMobile } = req.body;
  const user = await User.findOne({ where: { [Op.or]: [{ email: emailOrMobile }, { mobile: emailOrMobile }] } });
  if (!user) return res.status(404).json({ error: 'User not found' });
  const resetToken = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1h' });
  // send email/SMS with link: /reset?token=...
  res.json({ message: 'Reset link sent' });
});

// Update profile picture
router.post('/profile/pic', auth, upload.single('pic'), async (req, res) => {
  await req.user.update({ profilePic: req.file.path });
  res.json({ pic: req.file.path });
});

// Update mess name
router.put('/profile/mess-name', auth, async (req, res) => {
  await req.user.update({ messName: req.body.messName });
  res.json({ messName: req.body.messName });
});

// Upload mess logo (admin only)
router.post('/mess/logo', auth, require('../middleware/roleCheck')('super_admin'), upload.single('logo'), async (req, res) => {
  await req.user.update({ messLogo: req.file.path });
  res.json({ logo: req.file.path });
});

// Delete account request
router.delete('/account', auth, async (req, res) => {
  // Mark as deleted or send request to admin
  res.json({ message: 'Request sent to admin' });
});

// 2FA setup
router.get('/2fa/setup', auth, async (req, res) => {
  const secret = generateSecret();
  await req.user.update({ twoFactorSecret: secret.base32 });
  const qr = await getQRCode(secret, req.user.email);
  res.json({ secret: secret.base32, qr });
});
router.post('/2fa/verify', auth, async (req, res) => {
  const isValid = verifyToken(req.user.twoFactorSecret, req.body.token);
  if (isValid) await req.user.update({ isTwoFactorEnabled: true });
  res.json({ success: isValid });
});
// Get current user profile (for token validation)
router.get('/me', auth, async (req, res) => {
  res.json({
    id: req.user.id,
    name: req.user.name,
    email: req.user.email,
    mobile: req.user.mobile,
    role: req.user.role,
    messId: req.user.messId,
    messName: req.user.messName,
    balance: req.user.balance,
    profilePic: req.user.profilePic,
    messLogo: req.user.messLogo
  });
});
module.exports = router;