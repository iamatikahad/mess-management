const router = require('express').Router();
const auth = require('../middleware/auth');
const { sequelize, User, Meal, Expense, Payment } = require('../models');
const { calculateMealRate } = require('../utils/mealRate');
const PDFDocument = require('pdfkit');
const ExcelJS = require('exceljs');
const { Parser } = require('json2csv');
const { Op } = require('sequelize');

router.get('/monthly', auth, async (req, res) => {
  const { month, year, format } = req.query;
  const messId = req.user.messId;
  const start = `${year}-${String(parseInt(month)+1).padStart(2,'0')}-01`;
  const end = new Date(year, parseInt(month)+1, 0).toISOString().slice(0,10);
  
  const members = await User.findAll({ where: { messId, role: 'member' } });
  const mealRate = await calculateMealRate(messId, parseInt(month), parseInt(year));
  const totalMeals = await Meal.sum(sequelize.literal('"count" + "guestCount"'), { where: { messId, date: { [Op.between]: [start, end] } } });
  const totalExpense = await Expense.sum('amount', { where: { messId, date: { [Op.between]: [start, end] } } });
  
  const reportData = [];
  for (const member of members) {
    const meals = await Meal.sum(sequelize.literal('"count" + "guestCount"'), { where: { userId: member.id, date: { [Op.between]: [start, end] } } });
    const mealCost = (meals || 0) * mealRate;
    const bazarCost = await Expense.sum('amount', { where: { createdBy: member.id, date: { [Op.between]: [start, end] }, category: 'bazar' } });
    const guestMeals = await Meal.sum('guestCount', { where: { userId: member.id, date: { [Op.between]: [start, end] } } });
    const guestCost = guestMeals * mealRate;
    const totalCost = mealCost + (bazarCost || 0) + guestCost;
    const paid = await Payment.sum('amount', { where: { userId: member.id, date: { [Op.between]: [start, end] } } });
    const balance = (paid || 0) - totalCost;
    reportData.push({ name: member.name, meals, mealCost, bazarCost, guestMeals, guestCost, totalCost, paid, balance });
  }
  
  if (format === 'pdf') {
    const doc = new PDFDocument({ margin: 30 });
    res.setHeader('Content-Disposition', `attachment; filename=report_${month+1}_${year}.pdf`);
    res.setHeader('Content-Type', 'application/pdf');
    doc.pipe(res);
    doc.fontSize(18).text(`Monthly Report - ${parseInt(month)+1}/${year}`, { align: 'center' });
    doc.moveDown();
    doc.text(`Total Meals: ${totalMeals}`, { continued: true }).text(`   Total Expense: ${totalExpense}`, { align: 'right' });
    doc.text(`Meal Rate: ${mealRate.toFixed(2)} Tk`);
    doc.moveDown();
    let y = 150;
    doc.fontSize(10).text('Name', 50, y);
    doc.text('Meals', 150, y);
    doc.text('Meal Cost', 220, y);
    doc.text('Bazar', 300, y);
    doc.text('Guest Cost', 370, y);
    doc.text('Total', 450, y);
    doc.text('Paid', 520, y);
    doc.text('Balance', 590, y);
    y += 20;
    reportData.forEach(r => {
      doc.text(r.name, 50, y);
      doc.text(r.meals?.toFixed(1) || '0', 150, y);
      doc.text(r.mealCost?.toFixed(2) || '0', 220, y);
      doc.text(r.bazarCost?.toFixed(2) || '0', 300, y);
      doc.text(r.guestCost?.toFixed(2) || '0', 370, y);
      doc.text(r.totalCost?.toFixed(2) || '0', 450, y);
      doc.text(r.paid?.toFixed(2) || '0', 520, y);
      doc.text(r.balance?.toFixed(2) || '0', 590, y);
      y += 20;
    });
    doc.end();
  } else if (format === 'xlsx') {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Monthly Report');
    if (reportData.length) {
      sheet.columns = Object.keys(reportData[0]).map(k => ({ header: k, key: k, width: 15 }));
      sheet.addRows(reportData);
    }
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    await workbook.xlsx.write(res);
    res.end();
  } else if (format === 'csv') {
    const parser = new Parser({ fields: Object.keys(reportData[0] || {}) });
    const csv = parser.parse(reportData);
    res.setHeader('Content-Type', 'text/csv');
    res.send(csv);
  } else {
    res.json({ mealRate, totalMeals, totalExpense, reportData });
  }
});

module.exports = router;
