const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: DataTypes.STRING,
  email: { type: DataTypes.STRING, unique: true },
  mobile: { type: DataTypes.STRING, unique: true },
  password: DataTypes.STRING,
  role: { type: DataTypes.STRING, defaultValue: 'member' },
  messName: DataTypes.STRING,
  messId: DataTypes.UUID,
  balance: { type: DataTypes.DECIMAL(10,2), defaultValue: 0 },
  totalPaid: { type: DataTypes.DECIMAL(10,2), defaultValue: 0 },
  profilePic: DataTypes.STRING,
  messLogo: DataTypes.STRING,
  twoFactorSecret: DataTypes.STRING,
  isTwoFactorEnabled: { type: DataTypes.BOOLEAN, defaultValue: false },
  tokenVersion: { type: DataTypes.INTEGER, defaultValue: 0 },
  isMealOff: { type: DataTypes.BOOLEAN, defaultValue: false },
  mealOffReason: DataTypes.STRING,
  fcmToken: DataTypes.STRING
});

User.beforeCreate(async (user) => {
  if (user.password && user.changed('password')) {
    user.password = await bcrypt.hash(user.password, 10);
  }
});

User.beforeUpdate(async (user) => {
  if (user.password && user.changed('password')) {
    user.password = await bcrypt.hash(user.password, 10);
  }
});

User.prototype.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

module.exports = User;
