const cron = require('node-cron');
const { User, Mess } = require('../models');
const { sendMobilePush } = require('../utils/pushNotif');

cron.schedule('0 10 28-31 * *', async () => {
  const today = new Date();
  const lastDay = new Date(today.getFullYear(), today.getMonth()+1, 0).getDate();
  if (today.getDate() === lastDay) {
    const messes = await Mess.findAll();
    for (const mess of messes) {
      const members = await User.findAll({ where: { messId: mess.id, fcmToken: { [Op.ne]: null } } });
      for (const member of members) {
        await sendMobilePush(member.fcmToken, 'Monthly Report', 'Your monthly report is ready. Check the app.');
      }
    }
  }
});