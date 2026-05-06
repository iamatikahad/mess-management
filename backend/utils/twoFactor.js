const speakeasy = require('speakeasy');
const QRCode = require('qrcode');
function generateSecret() { return speakeasy.generateSecret({ length: 20 }); }
function verifyToken(secret, token) { return speakeasy.totp.verify({ secret, encoding: 'base32', token }); }
async function getQRCode(secret, email) { return await QRCode.toDataURL(`otpauth://totp/MessApp:${email}?secret=${secret.base32}&issuer=MessApp`); }
module.exports = { generateSecret, verifyToken, getQRCode };