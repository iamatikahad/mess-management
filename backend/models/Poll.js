const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Poll = sequelize.define('Poll', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  messId: DataTypes.UUID,
  question: DataTypes.STRING,
  options: DataTypes.JSONB, // [{text, votes:[]}]
  createdBy: DataTypes.UUID,
  expiresAt: DataTypes.DATE,
  isActive: { type: DataTypes.BOOLEAN, defaultValue: true }
});
module.exports = Poll;