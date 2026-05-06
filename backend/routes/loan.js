const router = require('express').Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/roleCheck');
const { Loan } = require('../models');

router.post('/', auth, admin('super_admin'), async (req, res) => {
  const loan = await Loan.create({ ...req.body, messId: req.user.messId });
  res.json(loan);
});

router.post('/pay/:id', auth, async (req, res) => {
  const loan = await Loan.findByPk(req.params.id);
  if (!loan) return res.status(404).json({ error: 'Not found' });
  const newPaid = loan.paidAmount + req.body.amount;
  await loan.update({ paidAmount: newPaid });
  res.json(loan);
});

router.get('/', auth, async (req, res) => {
  const loans = await Loan.findAll({ where: { userId: req.user.id } });
  res.json(loans);
});

module.exports = router;