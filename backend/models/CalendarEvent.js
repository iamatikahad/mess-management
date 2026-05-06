const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const CalendarEvent = sequelize.define('CalendarEvent', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  messId: DataTypes.UUID,
  title: DataTypes.STRING,
  type: DataTypes.ENUM('market', 'cooking', 'special'),
  assignedTo: { type: DataTypes.UUID },
  date: DataTypes.DATEONLY,
  note: DataTypes.TEXT
});
module.exports = CalendarEvent;