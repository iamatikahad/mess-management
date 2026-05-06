require('dotenv').config();
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { sequelize, User, Mess } = require('./models');

const routeModules = {
  auth: require('./routes/auth'),
  users: require('./routes/users'),
  dashboard: require('./routes/dashboard'),
  expense: require('./routes/expense'),
  expenses: require('./routes/expense'),
  meal: require('./routes/meal'),
  meals: require('./routes/meal'),
  payment: require('./routes/payment'),
  payments: require('./routes/payment'),
  report: require('./routes/report'),
  reports: require('./routes/report'),
  'export': require('./routes/export'),
  settings: require('./routes/settings'),
  poll: require('./routes/poll'),
  polls: require('./routes/poll'),
  calendar: require('./routes/calendar'),
  chat: require('./routes/chat'),
  loan: require('./routes/loan'),
  loans: require('./routes/loan'),
  notification: require('./routes/notification'),
  barcode: require('./routes/barcode'),
  voice: require('./routes/voice')
};

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
fs.mkdirSync(path.join(__dirname, 'uploads'), { recursive: true });
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const limiter = rateLimit({ windowMs: 60 * 1000, max: 100 });
app.use(limiter);

app.get('/api', (req, res) => res.json({ status: 'ok', message: 'Mess Management API is available' }));
Object.entries(routeModules).forEach(([key, router]) => app.use(`/api/${key}`, router));

const PORT = process.env.PORT || 5000;

async function init() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('Database connected and synced');
  } catch (error) {
    console.error('Unable to connect to database:', error);
    process.exit(1);
  }

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminMobile = process.env.ADMIN_MOBILE || '01700000000';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

  let admin = await User.findOne({ where: { email: adminEmail } });
  if (!admin) {
    const mess = await Mess.create({ name: 'House-12', code: 'ADMIN' });
    admin = await User.create({
      name: 'Admin',
      email: adminEmail,
      mobile: adminMobile,
      password: adminPassword,
      role: 'super_admin',
      messName: mess.name,
      messId: mess.id
    });
    await mess.update({ superAdminId: admin.id });
    console.log(`✅ Admin created: ${adminEmail} / ${adminPassword}`);
  } else {
    console.log(`✅ Admin already exists: ${adminEmail}`);
  }

  app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
}

init();
