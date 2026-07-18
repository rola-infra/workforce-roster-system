import crypto from 'crypto';

import PasswordResetToken from '../models/PasswordResetToken.js';

export const generatePasswordResetToken = async (employeeId) => {
  const rawToken = crypto.randomBytes(32).toString('hex');

  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');

  const expiresAt = new Date(Date.now() + 20 * 60 * 1000);

  await PasswordResetToken.create({
    employeeId,
    tokenHash,
    expiresAt,
  });

  return {
    rawToken,
    tokenHash,
    expiresAt,
  };
};
