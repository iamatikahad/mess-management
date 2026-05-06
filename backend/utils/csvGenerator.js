const { Parser } = require('json2csv');
const fs = require('fs');

function generateCSV(data, filename) {
  const parser = new Parser();
  const csv = parser.parse(data);
  fs.writeFileSync(filename, csv);
  return filename;
}

module.exports = generateCSV;