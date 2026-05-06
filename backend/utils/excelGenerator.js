const ExcelJS = require('exceljs');

async function generateExcelReport(data, filename) {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Monthly Report');
  sheet.columns = Object.keys(data[0]).map(key => ({ header: key, key, width: 15 }));
  sheet.addRows(data);
  await workbook.xlsx.writeFile(filename);
  return filename;
}

module.exports = generateExcelReport;