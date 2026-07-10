import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';
import Admin from '../models/Admin.js';

dotenv.config({ path: './src/config/.env' });

const MIN_PASSWORD_LENGTH = 8;
const SALT_ROUNDS = 12;

const run = async () => {
  const username = process.env.ADMIN_SEED_USERNAME;
  const password = process.env.ADMIN_SEED_PASSWORD;

  if (!username || !password) {
    console.error(
      'Missing ADMIN_SEED_USERNAME or ADMIN_SEED_PASSWORD in .env — set both and try again.',
    );
    process.exit(1);
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    console.error(
      `ADMIN_SEED_PASSWORD is too short — minimum ${MIN_PASSWORD_LENGTH} characters.`,
    );
    process.exit(1);
  }

  await connectDB();

  try {
    const existing = await Admin.findOne({ username: username.trim() });

    if (existing) {
      console.log(
        `Admin "${username}" already exists — skipping. Password was NOT updated. ` +
          `This script never modifies an existing Admin's credentials. ` +
          `There is no self-service or force-reset flow for Admin accounts in V1 — ` +
          `if this Admin's password needs to change, it must be done directly in the database.`,
      );
      return;
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    await Admin.create({
      username: username.trim(),
      passwordHash,
    });

    console.log(`Admin "${username}" created successfully.`);
  } catch (err) {
    console.error('Failed to seed Admin:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

run();
