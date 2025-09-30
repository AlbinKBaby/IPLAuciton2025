const User = require('../models/userModel');
const bcrypt = require('bcryptjs');

const setupAdmin = async () => {
  try {
    // Check if admin already exists
    const adminExists = await User.findOne({ role: 'admin' });
    
    if (!adminExists) {
      // Create admin user
      const email = process.env.ADMIN_EMAIL || 'admin@example.com';
      const password = process.env.ADMIN_PASSWORD || 'admin123';
      const adminUser = new User({
        name: 'Admin',
        email,
        password,
        role: 'admin',
      });

      // Pre-save hook on User will hash the password
      await adminUser.save();
      console.log('Admin user created successfully');
    } else {
      console.log('Admin user already exists');
    }
  } catch (error) {
    console.error('Error setting up admin user:', error);
  }
};

module.exports = setupAdmin;
