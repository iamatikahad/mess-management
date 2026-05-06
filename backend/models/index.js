const sequelize = require('../config/database');
const User = require('./User');
const Meal = require('./Meal');
const Expense = require('./Expense');
const Payment = require('./Payment');
const Mess = require('./Mess');
const Chat = require('./Chat');
const Announcement = require('./Announcement');
const Poll = require('./Poll');
const CalendarEvent = require('./CalendarEvent');
const Loan = require('./Loan');
const GuestConfig = require('./GuestConfig');

// Associations
User.belongsTo(Mess, { foreignKey: 'messId' });
Mess.hasMany(User);
Mess.belongsTo(User, { as: 'superAdmin', foreignKey: 'superAdminId' });

Meal.belongsTo(User, { foreignKey: 'userId' });
Meal.belongsTo(Mess);

Expense.belongsTo(User, { as: 'creator', foreignKey: 'createdBy' });
Expense.belongsTo(Mess);
Expense.belongsToMany(User, { through: 'ExpenseShares', as: 'sharedWith', foreignKey: 'expenseId' });

Payment.belongsTo(User, { foreignKey: 'userId' });
Payment.belongsTo(Mess);

Chat.belongsTo(Mess);
Chat.belongsTo(User, { as: 'sender', foreignKey: 'senderId' });

Announcement.belongsTo(Mess);
Announcement.belongsTo(User, { as: 'creator', foreignKey: 'createdBy' });

Poll.belongsTo(Mess);
Poll.belongsTo(User, { as: 'creator', foreignKey: 'createdBy' });

CalendarEvent.belongsTo(Mess);
CalendarEvent.belongsTo(User, { as: 'assigned', foreignKey: 'assignedTo' });

Loan.belongsTo(User);
Loan.belongsTo(Mess);

GuestConfig.belongsTo(Mess);

module.exports = {
  sequelize,
  User,
  Meal,
  Expense,
  Payment,
  Mess,
  Chat,
  Announcement,
  Poll,
  CalendarEvent,
  Loan,
  GuestConfig
};