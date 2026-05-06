const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Loan = sequelize.define('Loan', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  userId: DataTypes.UUID,
  amount: DataTypes.DECIMAL(10,2),
  paidAmount: { type: DataTypes.DECIMAL(10,2), defaultValue: 0 },
  reason: DataTypes.STRING,
  takenDate: DataTypes.DATEONLY,
  dueDate: DataTypes.DATEONLY
});
module.exports = Loan;