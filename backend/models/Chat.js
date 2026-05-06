const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Chat = sequelize.define('Chat', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  messId: DataTypes.UUID,
  senderId: DataTypes.UUID,
  message: DataTypes.TEXT,
  timestamp: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});
module.exports = Chat;