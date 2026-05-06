const cron = require('node-cron');
const { User, Mess } = require('../models');
const { sendMobilePush } = require('../utils/pushNotif');
cron.schedule('0 9 */5 * *', async () => {
  const dueUsers = await User.findAll({ where: { balance: { [Op.lt]: 0 } }, include: ['messId'] });
  for (const user of dueUsers) {
    if (user.fcmToken) sendMobilePush(user.fcmToken, 'Due Reminder', `Your balance is ${user.balance} Tk. Please pay soon.`);
  }
});