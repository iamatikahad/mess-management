const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const GuestConfig = sequelize.define('GuestConfig', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  messId: DataTypes.UUID,
  guestMealRate: DataTypes.DECIMAL(10,2),
  maxGuestPerMeal: { type: DataTypes.INTEGER, defaultValue: 5 },
  allowGuestForAll: { type: DataTypes.BOOLEAN, defaultValue: true }
});
module.exports = GuestConfig;