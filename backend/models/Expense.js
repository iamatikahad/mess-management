const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Expense = sequelize.define('Expense', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: DataTypes.STRING,
  amount: DataTypes.DECIMAL(10,2),
  category: DataTypes.ENUM('bazar','electricity','gas','water','rent','internet','other'),
  date: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
  createdBy: { type: DataTypes.UUID },
  receiptImage: DataTypes.STRING,
  isVerified: { type: DataTypes.BOOLEAN, defaultValue: false },
  shareType: { type: DataTypes.ENUM('auto','manual'), defaultValue: 'auto' },
  sharedAmount: DataTypes.DECIMAL(10,2),
  installment: { type: DataTypes.JSONB, defaultValue: null },
  recurring: { type: DataTypes.JSONB, defaultValue: null }
});
module.exports = Expense;