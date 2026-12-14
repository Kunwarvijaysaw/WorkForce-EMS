
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { User } from '../modules/users/user.model.js';

async function resetAdminPassword() {
  try {
    await mongoose.connect(env.MONGO_URI);

    const email = env.ADMIN_EMAIL.toLowerCase();

    const admin = await User.findOne({ email }).select('+password');

    if (!admin) {
      throw new Error(`Admin account not found: ${email}`);
    }

    if (admin.role !== 'ADMIN') {
      throw new Error('This account does not have ADMIN role.');
    }

    const hashedPassword = await bcrypt.hash(env.ADMIN_PASSWORD, 12);

    admin.password = hashedPassword;
    admin.isActive = true;

    await admin.save();

    console.log('Admin password updated successfully!');
    console.log(`Admin email: ${admin.email}`);

  } catch (error) {
    console.error('Password reset failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

resetAdminPassword();
