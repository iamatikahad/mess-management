const webPush = require('web-push');
const { Expo } = require('expo-server-sdk');

let expo = new Expo();

async function sendMobilePush(token, title, body, data = {}) {
  if (!Expo.isExpoPushToken(token)) return;
  const messages = [{
    to: token,
    sound: 'default',
    title,
    body,
    data
  }];
  await expo.sendPushNotificationsAsync(messages);
}

async function sendWebPush(subscription, title, body) {
  webPush.setVapidDetails(
    'mailto:admin@messmanager.com',
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
  );
  const payload = JSON.stringify({ title, body });
  await webPush.sendNotification(subscription, payload);
}

module.exports = { sendMobilePush, sendWebPush };