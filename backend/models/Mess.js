const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Mess = sequelize.define('Mess', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: DataTypes.STRING,
  code: DataTypes.STRING
});
module.exports = Mess;