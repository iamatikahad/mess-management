const router = require('express').Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/roleCheck');
const { Payment, User } = require('../models');
const PDFDocument = require('pdfkit');

router.post('/', auth, async (req, res) => {
  const { amount, method, transactionId } = req.body;
  const payment = await Payment.create({ userId: req.user.id, amount, method, transactionId, messId: req.user.messId });
  // Update user balance
  const user = req.user;
  const totalPaid = await Payment.sum('amount', { where: { userId: user.id } });
  await user.update({ totalPaid });
  // Recalculate balance (will be done by cron, but for instant we can call update)
  res.json(payment);
});

router.post('/bulk', auth, admin('super_admin'), async (req, res) => {
  const { payments } = req.body; // [{userId, amount, method}]
  const created = await Payment.bulkCreate(payments.map(p => ({ ...p, messId: req.user.messId })));
  res.json(created);
});

router.get('/history', auth, async (req, res) => {
  const payments = await Payment.findAll({ where: { userId: req.user.id }, order: [['date', 'DESC']] });
  res.json(payments);
});

router.get('/receipt/:id', auth, async (req, res) => {
  const payment = await Payment.findByPk(req.params.id);
  if (!payment || payment.userId !== req.user.id) return res.status(404).json({ error: 'Not found' });
  const doc = new PDFDocument();
  res.setHeader('Content-Type', 'application/pdf');
  doc.pipe(res);
  doc.fontSize(20).text('Payment Receipt', { align: 'center' });
  doc.text(`Amount: ${payment.amount} Tk`);
  doc.text(`Method: ${payment.method}`);
  doc.text(`Transaction ID: ${payment.transactionId}`);
  doc.text(`Date: ${payment.date}`);
  doc.end();
});

module.exports = router;