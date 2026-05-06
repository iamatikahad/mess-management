const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Announcement = sequelize.define('Announcement', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  messId: DataTypes.UUID,
  title: DataTypes.STRING,
  body: DataTypes.TEXT,
  createdBy: DataTypes.UUID,
  createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});
module.exports = Announcement;