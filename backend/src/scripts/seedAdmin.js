import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { User } from '../modules/users/user.model.js';

async function seed() {
  if (!env.ADMIN_NAME || !env.ADMIN_EMAIL || !env.ADMIN_PASSWORD || env.ADMIN_PASSWORD.length < 12) {
    throw new Error('Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters) in backend/.env');
  }
  await mongoose.connect(env.MONGO_URI);
  const email = env.ADMIN_EMAIL.toLowerCase();
  const existing = await User.findOne({ email });
  if (existing) {
    console.log('Admin account already exists; no changes made.');
  } else {
    const password = await bcrypt.hash(env.ADMIN_PASSWORD, 12);
    await User.create({ fullName: env.ADMIN_NAME, email, password, role: 'ADMIN', isActive: true });
    console.log(`Admin created: ${email}`);
  }
  await mongoose.disconnect();
}
seed().catch(async (error) => {
  console.error(error.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
