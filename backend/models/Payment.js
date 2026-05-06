const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Payment = sequelize.define('Payment', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  userId: { type: DataTypes.UUID },
  amount: DataTypes.DECIMAL(10,2),
  method: DataTypes.ENUM('cash','bKash','Nagad','rocket'),
  transactionId: { type: DataTypes.STRING, unique: true },
  date: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
  receiptUrl: DataTypes.STRING
});
module.exports = Payment;