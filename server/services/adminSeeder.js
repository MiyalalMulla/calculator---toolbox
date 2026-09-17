import bcrypt from 'bcryptjs';
import Admin from '../models/Admin.js';

export const seedAdmin = async () => {
  try {
    const adminCount = await Admin.countDocuments();
    if (adminCount > 0) {
      return;
    }

    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;

    if (!username || !password) {
      console.warn('[Admin Seeder Warning] ADMIN_USERNAME or ADMIN_PASSWORD not specified in env. Seeding skipped.');
      return;
    }

    if (password.length < 8) {
      console.warn('[Admin Seeder Warning] ADMIN_PASSWORD is too short (min 8 characters). Seeding skipped for security.');
      return;
    }

    const passwordHash = await bcrypt.hash(password, 12);
    await Admin.create({ username, passwordHash });
    console.log(`[Admin Seeder] Administrator user "${username}" successfully seeded.`);
  } catch (err) {
    console.error('[Admin Seeder Error] Failed to seed administrator:', err);
  }
};
