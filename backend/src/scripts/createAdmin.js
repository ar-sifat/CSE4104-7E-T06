// Creates the first admin account using ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD from .env
// Run with: npm run create-admin
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = process.env.ADMIN_EMAIL;
    const existing = await User.findOne({ email });

    if (existing) {
      console.log(`Admin already exists: ${email}`);
    } else {
      await User.create({
        name: process.env.ADMIN_NAME || 'System Admin',
        email,
        password: process.env.ADMIN_PASSWORD,
        role: 'admin',
      });
      console.log(`Admin created: ${email}`);
    }
  } catch (error) {
    console.error('Could not create admin:', error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
