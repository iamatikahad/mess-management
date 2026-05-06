const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Meal = sequelize.define('Meal', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  userId: { type: DataTypes.UUID, allowNull: false },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  type: { type: DataTypes.ENUM('breakfast', 'lunch', 'dinner'), allowNull: false },
  count: { type: DataTypes.DECIMAL(5,2), defaultValue: 0.00 },
  guestCount: { type: DataTypes.INTEGER, defaultValue: 0 },
  guestOf: { type: DataTypes.UUID },
  messId: { type: DataTypes.UUID },
  isOff: { type: DataTypes.BOOLEAN, defaultValue: false }
});
module.exports = Meal;