const express = require('express');
const cors = require('cors');
require('dotenv').config();

const healthRoutes = require('./routes/health');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const generateRoutes = require('./routes/generateRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const adminRoutes = require('./routes/adminRoutes');
const userModel = require('./models/userModel');
const generationModel = require('./models/generationModel');
const planModel = require('./models/planModel');
const transactionModel = require('./models/transactionModel');
const adminModel = require('./models/adminModel');

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || true,
    credentials: true,
  })
);
app.use(express.json());

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api', userRoutes);
app.use('/api/generate', generateRoutes);
app.use('/api', paymentRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    if (process.env.DB_HOST) {
      await userModel.ensureTable();
      console.log('users table ready');
      await generationModel.ensureTable();
      console.log('generations table ready');
      await planModel.ensureTable();
      console.log('plans table ready (seeded)');
      await transactionModel.ensureTable();
      console.log('transactions table ready');
      await adminModel.ensureTable();
      console.log('admins table ready');
      const seeded = await adminModel.seedFromEnv();
      if (seeded === 'created') {
        console.log(`seeded admin from env (${process.env.ADMIN_EMAIL})`);
      } else if (seeded === 'updated') {
        console.log(`updated admin password from env (${process.env.ADMIN_EMAIL})`);
      }
    } else {
      console.warn('DB_HOST not set — skipping table check. Auth APIs will fail until DB is configured.');
    }
  } catch (err) {
    console.error('Failed to ensure tables:', err.message);
  }
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})();
