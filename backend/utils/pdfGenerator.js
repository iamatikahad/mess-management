const PDFDocument = require('pdfkit');
const fs = require('fs');
async function generateMonthlyReportPDF(data, filename) {
  const doc = new PDFDocument({ margin: 30 });
  doc.pipe(fs.createWriteStream(filename));
  doc.fontSize(20).text(`Mess Report - ${data.month}/${data.year}`, { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Total Meals: ${data.totalMeals}  |  Total Expense: ${data.totalExpense}  |  Meal Rate: ${data.mealRate}`);
  doc.moveDown();
  doc.text('Member-wise Report:', { underline: true });
  data.members.forEach(m => {
    doc.text(`${m.name}: Meals=${m.meals}, Cost=${m.cost}, Paid=${m.paid}, Balance=${m.balance}`);
  });
  doc.end();
  return filename;
}
module.exports = generateMonthlyReportPDF;