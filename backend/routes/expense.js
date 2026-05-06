const router = require('express').Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/roleCheck');
const upload = require('../middleware/upload');
const { Expense, User, Mess } = require('../models');
const { Op } = require('sequelize');

router.post('/', auth, upload.single('receipt'), async (req, res) => {
  const { title, amount, category, shareWith, shareType, installment, recurring } = req.body;
  let sharedAmount = null;
  if (shareType === 'manual' && shareWith) {
    const selectedUsers = JSON.parse(shareWith);
    sharedAmount = parseFloat(amount) / selectedUsers.length;
  }
  const expense = await Expense.create({
    title, amount, category, createdBy: req.user.id, messId: req.user.messId,
    receiptImage: req.file ? req.file.path : null,
    shareType, sharedAmount, installment: installment ? JSON.parse(installment) : null,
    recurring: recurring ? JSON.parse(recurring) : null
  });
  if (shareWith) {
    const users = JSON.parse(shareWith);
    await expense.setSharedWith(users);
  }
  res.json(expense);
});

router.put('/:id/verify', auth, admin('super_admin'), async (req, res) => {
  await Expense.update({ isVerified: true }, { where: { id: req.params.id, messId: req.user.messId } });
  res.json({ verified: true });
});

router.get('/', auth, async (req, res) => {
  const { category, month, year } = req.query;
  const where = { messId: req.user.messId };
  if (category) where.category = category;
  if (month && year) where.date = { [Op.between]: [`${year}-${month}-01`, `${year}-${month}-31`] };
  const expenses = await Expense.findAll({ where, include: [{ association: 'sharedWith', attributes: ['id','name'] }], order: [['date','DESC']] });
  res.json(expenses);
});

router.post('/recurring', auth, admin('super_admin'), async (req, res) => {
  const { title, amount, category, interval } = req.body;
  const expense = await Expense.create({ title, amount, category, createdBy: req.user.id, messId: req.user.messId, recurring: { isRecurring: true, interval } });
  res.json(expense);
});

module.exports = router;