const twilio = require('twilio');
const nodemailer = require('nodemailer');
const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

async function sendSmsOtp(mobile, otp) {
  await client.messages.create({ body: `Your OTP: ${otp}`, from: process.env.TWILIO_PHONE, to: mobile });
}
async function sendEmailOtp(email, otp) {
  const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user: 'your_email', pass: 'your_pass' } });
  await transporter.sendMail({ to: email, subject: 'Login OTP', text: `Your OTP: ${otp}` });
}
module.exports = { sendSmsOtp, sendEmailOtp };