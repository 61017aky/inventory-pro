require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');

(async () => {
  const email = (process.argv[2] || '').toLowerCase().trim();
  const newPassword = process.argv[3] || '';
  if (!email || newPassword.length < 8) {
    console.log('Usage: node scripts/reset-password.js <email> <new-password>  (at least 8 characters)');
    process.exit(1);
  }
  await connectDB();
  const user = await User.findOne({ email });
  if (!user) {
    console.log('No user found with that email');
    process.exit(1);
  }
  user.password = newPassword;
  await user.save();
  console.log(`Password updated for ${email}`);
  process.exit(0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
